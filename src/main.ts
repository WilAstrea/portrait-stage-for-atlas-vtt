import { debounce, Notice, Plugin, TFile, type EventRef, type Menu, type TAbstractFile } from 'obsidian';
import { AssetManagerEyes } from './atlas/AssetManagerEyes';
import { AtlasToolbar } from './atlas/AtlasToolbar';
import { AtlasAssetResolver, sameTag, type AtlasImage } from './atlas/atlasAssets';
import { isAtlasCopy, OriginalFinder } from './atlas/originals';
import { InitiativeLink } from './atlas/InitiativeLink';
import { PlayerWindowBridge } from './atlas/PlayerWindowBridge';
import { t } from './i18n';
import { imageUrl, isImageFile } from './images';
import { readData, StageSettingTab, type PluginData, type SettingsHost, type SoundEvent } from './settings';
import { StageSounds } from './sounds';
import { readStage, type NewPortrait } from './stage/stageState';
import { SceneLibrary } from './stage/SceneLibrary';
import { StageStore } from './stage/StageStore';
import { SLOT_COUNT, type Portrait, type SavedScene, type StageLook } from './stage/types';
import { ConfirmModal, ImagePickerModal, PortraitPickerModal, ScenePickerModal, TextPromptModal } from './ui/modals';
import { TutorialModal } from './ui/TutorialModal';
import type { PanelHost } from './ui/StagePanel';
import { STAGE_VIEW_TYPE, StageView } from './ui/StageView';

/** Atlas tells other views its library changed with this workspace event. */
const ATLAS_ASSETS_CHANGED = 'atlas-vtt:refresh-assets';

/** The workspace's `on` for events Obsidian's types do not list. */
type CustomEvents = { on(name: string, callback: () => void): EventRef };

export default class PortraitStagePlugin extends Plugin implements SettingsHost, PanelHost {
  data!: PluginData;
  store!: StageStore;
  scenes!: SceneLibrary;
  private bridge!: PlayerWindowBridge;
  private eyes!: AssetManagerEyes;
  private resolver!: AtlasAssetResolver;
  private toolbar!: AtlasToolbar;
  private originals!: OriginalFinder;
  private sounds!: StageSounds;
  private initiative!: InitiativeLink;
  private readonly lookListeners = new Set<() => void>();
  private readonly requestSave = debounce(() => void this.persist(), 400, true);

  async onload(): Promise<void> {
    this.data = readData(await this.loadData());
    this.store = new StageStore(readStage(this.data.stage), this.data.imagePrefs, () => this.data.look.layout, () => this.requestSave());
    this.scenes = new SceneLibrary(this.data.scenes, () => this.requestSave());
    this.resolver = new AtlasAssetResolver(this.app);
    this.bridge = new PlayerWindowBridge(this.app, this.store, this.data.look, (path) => imageUrl(this.app, path));
    this.originals = new OriginalFinder(this.app, () => this.data.originals, () => this.data.findOriginals);
    this.eyes = new AssetManagerEyes(this.store, this.resolver, () => this.data.eyeButton, (image) => this.portraitOf(image));
    this.sounds = new StageSounds(this.app, this.store, () => this.data.sounds);
    this.register(() => this.sounds.destroy());
    this.initiative = new InitiativeLink(this.app, this.store, {
      enabled: () => this.data.initiativeLink,
      bringsIn: () => this.data.turnBringsIn,
      portraitOf: (token) => ({
        path: this.originals.pathFor({ path: token.imagePath, name: token.name }),
        name: token.name || (token.imagePath.split('/').pop() ?? ''),
        assetId: token.assetId,
        source: token.imagePath,
      }),
      showsPicture: (portraitPath, picture, name) => this.originals.pathFor({ path: picture, name }) === portraitPath,
    });
    this.register(() => this.initiative.destroy());
    this.register(() => this.bridge.destroy());
    this.register(() => this.eyes.destroy());
    this.toolbar = new AtlasToolbar(this.app, this);
    this.register(() => this.toolbar.stop());

    this.registerView(STAGE_VIEW_TYPE, (leaf) => new StageView(leaf, this));
    this.addRibbonIcon('drama', t('command.open'), () => void this.openPanel());
    this.addSettingTab(new StageSettingTab(this.app, this));
    this.registerCommands();
    this.registerAdditiveSpotlights();
    this.registerMenus();
    this.registerWindows();
    this.registerVaultFollowing();
  }

  onunload(): void {
    void this.persist();
  }

  /** What the stage shows for an Atlas token: its full-quality original when one is known, on the left for protagonists. */
  private portraitOf(image: AtlasImage): NewPortrait {
    return {
      path: this.originals.pathFor(image),
      name: image.name,
      leftFirst: image.tags.some((tag) => sameTag(tag, this.data.protagonistTag)),
      assetId: image.id,
      source: image.path,
    };
  }

  /**
   * Portraits and scenes still showing Atlas's 400 px copy of a token (shown before its original was
   * found, or by an older version) take the original once one is known.
   */
  private upgradeCopies(): void {
    for (const portrait of this.store.get().portraits) {
      if (!isAtlasCopy(portrait.path)) continue;
      const path = this.originals.pathFor({ path: portrait.path, name: portrait.name });
      if (path !== portrait.path) this.store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source ?? portrait.path });
    }
    this.scenes.mapPaths((p) => (isAtlasCopy(p.path) ? this.originals.pathFor({ path: p.path, name: p.name }) : p.path));
  }

  playSound(event: SoundEvent): void {
    this.sounds.play(event);
  }

  toggleAssetManager(): boolean {
    return this.toolbar.toggleAssetManagerOfActive();
  }

  /** The GM picks the original of an Atlas token copy: shown now, and whenever the token's eye is pressed. */
  chooseOriginal(portrait: Portrait): void {
    const copy = portrait.path;
    const atlasCopy = portrait.source ?? (isAtlasCopy(copy) ? copy : null);
    const found = atlasCopy ? this.originals.find({ path: atlasCopy, name: portrait.name }) : null;
    const modal = new ImagePickerModal(this.app, (file) => {
      const source = portrait.source ?? (isAtlasCopy(copy) ? copy : null);
      if (source) this.data.originals[source] = file.path;
      this.store.replaceImage(portrait.id, { path: file.path, name: portrait.name, source });
      this.requestSave();
    });
    modal.open();
    // The likeliest original first: its name typed in.
    if (found) modal.inputEl.value = found.basename;
    modal.inputEl.dispatchEvent(new Event('input'));
  }

  look(): StageLook {
    return this.data.look;
  }

  onLookChange(listener: () => void): () => void {
    this.lookListeners.add(listener);
    return () => this.lookListeners.delete(listener);
  }

  playerAspect(): number | null {
    return this.bridge.aspect();
  }

  playerWindowShowing(): boolean {
    return this.bridge.showing;
  }

  onPlayerWindowChange(listener: () => void): () => void {
    return this.bridge.onShowingChange(listener);
  }

  /** Puts a vault image on stage, at `slot` when one is given. */
  addImage(path: string, slot?: number): void {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!isImageFile(file)) return;
    const result = this.store.add({ path: file.path, name: file.basename });
    if (result === 'full') new Notice(t('notice.full', { max: SLOT_COUNT }));
    if (slot === undefined || result === 'full') return;
    const portrait = this.store.get().portraits.find((p) => p.path === file.path);
    if (portrait) this.store.moveTo(portrait.id, slot);
  }

  /** Every Atlas token tagged as a protagonist on stage, on the left; who is out of the scene steps back in. */
  async bringProtagonists(): Promise<void> {
    const tag = this.data.protagonistTag;
    const images = (await this.resolver.tagged(tag)).map((image) => this.portraitOf(image));
    if (images.length === 0) {
      new Notice(t('notice.protagonists.none', { tag }));
      return;
    }
    const { left } = this.store.bringIn(images);
    if (left > 0) new Notice(t('notice.protagonists.full', { n: left }));
  }

  saveScene(): void {
    const save = (): void =>
      new TextPromptModal(this.app, t('scenes.prompt'), '', (name) => {
        const result = this.scenes.save(name, this.store.scene());
        new Notice(t(result === 'created' ? 'scenes.saved' : 'scenes.replaced', { name }));
      }).open();
    if (this.store.get().portraits.length === 0) new ConfirmModal(this.app, t('scenes.confirmEmpty'), save).open();
    else save();
  }

  updateScene(scene: SavedScene): void {
    this.scenes.update(scene.id, this.store.scene());
    new Notice(t('scenes.replaced', { name: scene.name }));
  }

  /** The stage as the scene arranges it; images deleted since it was saved are left out. */
  loadScene(scene: SavedScene): void {
    const present = scene.portraits.filter((p) => isImageFile(this.app.vault.getAbstractFileByPath(p.path)));
    const missing = scene.portraits.length - present.length;
    if (missing > 0) new Notice(t('scenes.missing', { n: missing }));
    this.store.applyScene(present);
  }

  showTutorial(): void {
    new TutorialModal(this.app, (openPanel) => {
      if (!this.data.tutorialSeen) {
        this.data.tutorialSeen = true;
        this.requestSave();
      }
      if (openPanel) void this.openPanel();
    }).open();
  }

  settingsChanged(): void {
    this.bridge.setLook({ ...this.data.look });
    this.upgradeCopies();
    this.eyes.rescan();
    for (const listener of this.lookListeners) listener();
    this.requestSave();
  }

  private async persist(): Promise<void> {
    this.data.stage = this.store.get();
    this.data.imagePrefs = this.store.imagePrefs();
    this.data.scenes = [...this.scenes.list()];
    await this.saveData(this.data);
  }

  /** The panel in the Atlas map last used; in the sidebar when no map is open. */
  private async openPanel(): Promise<void> {
    if (!this.toolbar.toggleActive()) await this.openSidebar();
  }

  private async openSidebar(): Promise<void> {
    const existing = this.app.workspace.getLeavesOfType(STAGE_VIEW_TYPE)[0];
    const leaf = existing ?? this.app.workspace.getRightLeaf(false);
    if (!leaf) return;
    if (!existing) await leaf.setViewState({ type: STAGE_VIEW_TYPE, active: true });
    await this.app.workspace.revealLeaf(leaf);
  }

  private registerCommands(): void {
    this.addCommand({ id: 'open-panel', name: t('command.open'), callback: () => void this.openPanel() });
    this.addCommand({ id: 'open-sidebar', name: t('command.openSidebar'), callback: () => void this.openSidebar() });
    this.addCommand({ id: 'tutorial', name: t('command.tour'), callback: () => this.showTutorial() });
    this.addCommand({ id: 'clear', name: t('command.clear'), callback: () => this.store.clear() });
    this.addCommand({ id: 'cinema', name: t('command.cinema'), callback: () => this.store.setEffect('cinema', !this.store.get().effects.cinema) });
    this.addCommand({ id: 'blur', name: t('command.blur'), callback: () => this.store.setEffect('blur', !this.store.get().effects.blur) });
    this.addCommand({ id: 'rain', name: t('command.rain'), callback: () => this.store.setEffect('rain', !this.store.get().effects.rain) });
    this.addCommand({ id: 'shake', name: t('command.shake'), callback: () => this.store.pulse({ kind: 'shake' }) });
    this.addCommand({ id: 'flash', name: t('command.flash'), callback: () => this.store.pulse({ kind: 'flash', color: 'white' }) });
    this.addCommand({ id: 'flash-red', name: t('command.flashRed'), callback: () => this.store.pulse({ kind: 'flash', color: 'red' }) });
    this.addCommand({ id: 'protagonists', name: t('command.protagonists'), callback: () => void this.bringProtagonists() });
    this.addCommand({
      id: 'bench-all',
      name: t('command.benchAll'),
      callback: () => {
        const portraits = this.store.get().portraits;
        this.store.benchAll(!portraits.every((p) => p.benched));
      },
    });
    this.addCommand({ id: 'save-scene', name: t('command.saveScene'), callback: () => this.saveScene() });
    this.addCommand({
      id: 'load-scene',
      name: t('command.loadScene'),
      callback: () => new ScenePickerModal(this.app, this.scenes.list(), (scene) => this.loadScene(scene)).open(),
    });
    this.addCommand({ id: 'toggle', name: t('command.toggle'), callback: () => this.store.setVisible(!this.store.get().visible) });
    this.addCommand({ id: 'clear-spotlight', name: t('command.clearSpotlight'), callback: () => this.store.clearSpotlight() });
    for (let slot = 0; slot < SLOT_COUNT; slot++) {
      this.addCommand({
        id: `spotlight-${slot + 1}`,
        name: t('command.spotlight', { n: slot + 1 }),
        checkCallback: (checking) => {
          const portrait = this.store.get().portraits.find((p) => p.slot === slot);
          if (!portrait) return false;
          if (!checking) this.store.spotlight(portrait.id, false);
          return true;
        },
      });
    }
  }

  private registerAdditiveSpotlights(): void {
    for (let slot = 0; slot < SLOT_COUNT; slot++) {
      this.addCommand({
        id: `add-spotlight-${slot + 1}`,
        name: t('command.addSpotlight', { n: slot + 1 }),
        checkCallback: (checking) => {
          const portrait = this.store.get().portraits.find((p) => p.slot === slot);
          if (!portrait) return false;
          if (!checking) this.store.spotlight(portrait.id, true);
          return true;
        },
      });
    }
  }

  private registerMenus(): void {
    this.registerEvent(this.app.workspace.on('file-menu', (menu, file) => this.addFileItems(menu, file)));
  }

  private addFileItems(menu: Menu, file: TAbstractFile): void {
    if (!isImageFile(file)) return;
    const shown = this.store.isShown(file.path);
    menu.addItem((item) =>
      item
        .setSection('atlas-portrait-stage')
        .setTitle(shown ? t('menu.hide') : t('menu.show'))
        .setIcon(shown ? 'eye-off' : 'eye')
        .onClick(() => {
          if (this.store.toggle({ path: file.path, name: file.basename }) === 'full') new Notice(t('notice.full', { max: SLOT_COUNT }));
        }),
    );
    const portraits = this.store.get().portraits;
    if (shown || portraits.length === 0) return;
    menu.addItem((item) =>
      item
        .setSection('atlas-portrait-stage')
        .setTitle(t('action.replace'))
        .setIcon('replace')
        .onClick(() => new PortraitPickerModal(this.app, portraits, (p) => this.store.replaceImage(p.id, { path: file.path, name: p.name })).open()),
    );
  }

  /** The player window and the asset manager may live in any window: watch each as it opens. */
  private registerWindows(): void {
    this.registerEvent(
      this.app.workspace.on('window-open', (_win, win) => {
        this.bridge.watch(win);
        this.eyes.observe(win.document);
      }),
    );
    this.registerEvent(
      this.app.workspace.on('window-close', (_win, win) => {
        this.bridge.unwatch(win);
        this.eyes.forget(win.document);
      }),
    );
    this.registerEvent(
      this.app.workspace.on('layout-change', () => {
        this.bridge.scan();
        this.toolbar.sync();
        this.initiative.sync();
      }),
    );
    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        this.toolbar.sync();
        this.initiative.sync();
      }),
    );
    this.registerEvent(
      (this.app.workspace as unknown as CustomEvents).on(ATLAS_ASSETS_CHANGED, () => {
        this.resolver.forget();
        this.eyes.rescan();
      }),
    );
    this.app.workspace.onLayoutReady(() => {
      this.eyes.observe(document);
      this.app.workspace.iterateAllLeaves((leaf) => {
        const win = leaf.view.containerEl.ownerDocument.defaultView;
        if (win && win !== window) {
          this.bridge.watch(win);
          this.eyes.observe(win.document);
        }
      });
      this.bridge.scan();
      this.toolbar.sync();
      this.upgradeCopies();
      this.initiative.sync();
      if (!this.data.tutorialSeen) this.showTutorial();
    });
  }

  private registerVaultFollowing(): void {
    // The index of originals follows the vault.
    const upgrade = debounce(() => this.upgradeCopies(), 1000, true);
    for (const event of ['create', 'delete', 'rename'] as const) {
      this.registerEvent(
        this.app.vault.on(event as 'create', () => {
          this.originals.invalidate();
          upgrade();
        }),
      );
    }
    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (!(file instanceof TFile)) return;
        this.store.renamePath(oldPath, file.path);
        this.scenes.renamePath(oldPath, file.path);
        for (const [copy, original] of Object.entries(this.data.originals)) if (original === oldPath) this.data.originals[copy] = file.path;
      }),
    );
    this.registerEvent(
      this.app.vault.on('delete', (file) => {
        const portrait = this.store.get().portraits.find((p) => p.path === file.path);
        if (portrait) this.store.remove(portrait.id);
      }),
    );
  }
}
