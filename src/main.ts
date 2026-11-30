import { debounce, Notice, Plugin, type EventRef } from 'obsidian';
import { AssetManagerEyes } from './atlas/AssetManagerEyes';
import { AtlasToolbar } from './atlas/AtlasToolbar';
import { AtlasAssetResolver } from './atlas/atlasAssets';
import { AtlasMapLink } from './atlas/AtlasMapLink';
import type { Combatant } from './atlas/atlasMap';
import { ConditionCatalog } from './atlas/conditionCatalog';
import { OriginalFinder } from './atlas/originals';
import { PlayerWindowBridge } from './atlas/PlayerWindowBridge';
import { t } from './i18n';
import { imageUrl, isImageFile } from './images';
import { registerCommands, type CommandHost } from './commands';
import { readData, type PluginData, type SoundEvent } from './data';
import { CharacterLinks } from './notes/CharacterLinks';
import { CharacterNotes } from './notes/characterNotes';
import { StageSettingTab, type SettingsHost } from './settings';
import type { ConditionDefinition } from './stage/conditions';
import { StageSounds } from './sounds';
import { readStage } from './stage/stageState';
import { SceneActions } from './stage/sceneActions';
import { SceneLibrary } from './stage/SceneLibrary';
import { StageStore } from './stage/StageStore';
import { SLOT_COUNT, type Portrait, type SavedScene, type StageLook } from './stage/types';
import { TOUR_VERSION, TutorialModal } from './ui/TutorialModal';
import type { PanelHost } from './ui/StagePanel';
import { STAGE_VIEW_TYPE, StageView } from './ui/StageView';
import { followVault } from './vaultFollowing';

/** Atlas tells other views its library changed with this workspace event. */
const ATLAS_ASSETS_CHANGED = 'atlas-vtt:refresh-assets';
/** …and that a collection's or campaign's settings (its conditions among them) changed with this one. */
const ATLAS_SETTINGS_CHANGED = 'atlas-vtt:collection-settings-changed';

/** The workspace's `on` for events Obsidian's types do not list. */
type CustomEvents = { on(name: string, callback: () => void): EventRef };

export default class PortraitStagePlugin extends Plugin implements SettingsHost, PanelHost, CommandHost {
  data!: PluginData;
  store!: StageStore;
  scenes!: SceneLibrary;
  private bridge!: PlayerWindowBridge;
  private eyes!: AssetManagerEyes;
  private resolver!: AtlasAssetResolver;
  private toolbar!: AtlasToolbar;
  private originals!: OriginalFinder;
  private sounds!: StageSounds;
  private catalog!: ConditionCatalog;
  private characters!: CharacterLinks;
  private mapLink!: AtlasMapLink;
  private sceneActions!: SceneActions;
  private readonly lookListeners = new Set<() => void>();
  private readonly requestSave = debounce(() => void this.persist(), 400, true);

  async onload(): Promise<void> {
    this.data = readData(await this.loadData());
    this.store = new StageStore(readStage(this.data.stage), this.data.imagePrefs, () => this.data.look.layout, () => this.requestSave());
    this.scenes = new SceneLibrary(this.data.scenes, () => this.requestSave());
    this.sceneActions = new SceneActions(this.app, this.store, this.scenes);
    this.resolver = new AtlasAssetResolver(this.app);
    this.bridge = new PlayerWindowBridge(this.app, this.store, this.data.look, (path) => imageUrl(this.app, path));
    this.originals = new OriginalFinder(this.app, () => this.data.originals, () => this.data.findOriginals);
    const notes = new CharacterNotes(this.app, () => this.data.portraitField);
    this.characters = new CharacterLinks(this.app, this.store, notes, this.originals, {
      portraitField: () => this.data.portraitField,
      protagonistTag: () => this.data.protagonistTag,
      rememberOriginal: (copy, path) => {
        this.data.originals[copy] = path;
        this.requestSave();
      },
    });
    this.eyes = new AssetManagerEyes(this.store, this.resolver, () => this.data.eyeButton, (image) => this.characters.portraitOf(image));
    this.sounds = new StageSounds(this.app, this.store, () => this.data.sounds);
    this.register(() => this.sounds.destroy());
    this.catalog = new ConditionCatalog(this.app);
    this.mapLink = new AtlasMapLink(this.app, this.store, this.catalog, {
      turnSpotlight: () => this.data.initiativeLink,
      bringsIn: () => this.data.turnBringsIn,
      showcaseWho: () => this.data.look.showcaseWho,
      protagonistTag: () => this.data.protagonistTag,
      portraitOf: (token) => this.characters.tokenPortrait(token),
      artOf: (token) => this.characters.artOf(token),
      showsPicture: (portraitPath, picture, name) => this.originals.pathFor({ path: picture, name }) === portraitPath,
    });
    this.register(() => this.mapLink.destroy());
    this.register(() => this.bridge.destroy());
    this.register(() => this.eyes.destroy());
    this.toolbar = new AtlasToolbar(this.app, this);
    this.register(() => this.toolbar.stop());

    this.registerView(STAGE_VIEW_TYPE, (leaf) => new StageView(leaf, this));
    this.addRibbonIcon('drama', t('command.open'), () => void this.openPanel());
    this.addSettingTab(new StageSettingTab(this.app, this));
    registerCommands(this);
    this.registerWindows();
    followVault(this, {
      store: this.store,
      scenes: this.scenes,
      originals: this.originals,
      catalog: this.catalog,
      originalsChosen: () => this.data.originals,
      artMayChange: () => {
        this.upgradeCopies();
        this.mapLink.refresh();
      },
    });
  }

  onunload(): void {
    void this.persist();
  }

  /**
   * Portraits and scenes still showing Atlas's 400 px copy of a token (shown before its original was
   * found, or by an older version) take the original once one is known.
   */
  private upgradeCopies(): void {
    for (const portrait of this.store.get().portraits) {
      const path = this.characters.betterPicture(portrait);
      if (path !== portrait.path) this.store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source ?? portrait.path, notePath: portrait.notePath });
    }
    this.scenes.mapPaths((p) => this.characters.betterPicture(p));
  }

  playSound(event: SoundEvent): void {
    this.sounds.play(event);
  }

  combatants(): Combatant[] {
    return this.mapLink.combatants();
  }

  changeHp(tokenId: string, delta: number): boolean {
    return this.mapLink.changeHp(tokenId, delta);
  }

  onCombatChange(listener: () => void): () => void {
    return this.mapLink.onChange(listener);
  }

  mapConditions(): readonly ConditionDefinition[] {
    return this.mapLink.mapConditions();
  }

  setCondition(tokenId: string, conditionId: string, on: boolean): void {
    if (!this.mapLink.setCondition(tokenId, conditionId, on)) new Notice(t('notice.noMap'));
  }

  linkNote(portrait: Portrait): void {
    this.characters.linkNote(portrait);
  }

  unlinkNote(portrait: Portrait): void {
    this.characters.unlinkNote(portrait);
  }

  openNote(path: string): void {
    this.characters.openNote(path);
  }

  toggleAssetManager(): boolean {
    return this.toolbar.toggleAssetManagerOfActive();
  }

  chooseOriginal(portrait: Portrait): void {
    this.characters.chooseOriginal(portrait);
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
    const images = (await this.resolver.tagged(tag)).map((image) => this.characters.portraitOf(image));
    if (images.length === 0) {
      new Notice(t('notice.protagonists.none', { tag }));
      return;
    }
    const { left } = this.store.bringIn(images);
    if (left > 0) new Notice(t('notice.protagonists.full', { n: left }));
  }

  saveScene(): void {
    this.sceneActions.save();
  }

  updateScene(scene: SavedScene): void {
    this.sceneActions.update(scene);
  }

  loadScene(scene: SavedScene): void {
    this.sceneActions.load(scene);
  }

  showTutorial(): void {
    new TutorialModal(this.app, this.data.tutorialVersion, (openPanel) => {
      if (this.data.tutorialVersion !== TOUR_VERSION) {
        this.data.tutorialVersion = TOUR_VERSION;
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
  async openPanel(): Promise<void> {
    if (!this.toolbar.toggleActive()) await this.openSidebar();
  }

  async openSidebar(): Promise<void> {
    const existing = this.app.workspace.getLeavesOfType(STAGE_VIEW_TYPE)[0];
    const leaf = existing ?? this.app.workspace.getRightLeaf(false);
    if (!leaf) return;
    if (!existing) await leaf.setViewState({ type: STAGE_VIEW_TYPE, active: true });
    await this.app.workspace.revealLeaf(leaf);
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
        this.mapLink.sync();
      }),
    );
    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        this.toolbar.sync();
        this.mapLink.sync();
      }),
    );
    this.registerEvent(
      (this.app.workspace as unknown as CustomEvents).on(ATLAS_ASSETS_CHANGED, () => {
        this.resolver.forget();
        this.eyes.rescan();
      }),
    );
    this.registerEvent((this.app.workspace as unknown as CustomEvents).on(ATLAS_SETTINGS_CHANGED, () => this.catalog.invalidate()));
    this.app.workspace.onLayoutReady(() => {
      this.eyes.observe(activeDocument);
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
      this.mapLink.sync();
      if (this.data.tutorialVersion !== TOUR_VERSION) this.showTutorial();
    });
  }
}
