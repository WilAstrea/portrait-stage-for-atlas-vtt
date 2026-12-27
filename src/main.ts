import { debounce, Notice, Plugin, TFile } from 'obsidian';
import { AssetManagerEyes } from './atlas/AssetManagerEyes';
import { AtlasToolbar } from './atlas/AtlasToolbar';
import { AtlasAssetResolver } from './atlas/atlasAssets';
import { AtlasMapLink } from './atlas/AtlasMapLink';
import type { Combatant } from './atlas/atlasMap';
import { ConditionCatalog } from './atlas/conditionCatalog';
import { knowFileSizes, OriginalFinder } from './atlas/originals';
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
import { CoachTour } from './ui/CoachTour';
import { TOUR_VERSION, tourSteps } from './ui/tourSteps';
import type { PanelHost } from './ui/StagePanel';
import { STAGE_VIEW_TYPE, StageView } from './ui/StageView';
import { forgetThumbnails } from './ui/thumbnails';
import { followVault } from './vaultFollowing';
import { watchWorkspace } from './workspaceWatch';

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
  private tour: CoachTour | null = null;
  private readonly requestSave = debounce(() => void this.persist(), 400, true);

  async onload(): Promise<void> {
    this.data = readData(await this.loadData());
    knowFileSizes((path) => {
      const file = this.app.vault.getAbstractFileByPath(path);
      return file instanceof TFile ? file.stat.size : null;
    });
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
      tokensOfNote: (path) => this.resolver.tokensOfNote(path),
      showsPicture: (portraitPath, picture, name) => this.originals.pathFor({ path: picture, name }) === portraitPath,
    });
    this.register(this.resolver.onRead(() => this.mapLink.refresh()));
    for (const part of [this.mapLink, this.bridge, this.eyes]) this.register(() => part.destroy());
    this.toolbar = new AtlasToolbar(this.app, this);
    this.register(() => this.toolbar.stop());

    this.registerView(STAGE_VIEW_TYPE, (leaf) => new StageView(leaf, this));
    this.addRibbonIcon('drama', t('command.open'), () => void this.openPanel());
    this.addSettingTab(new StageSettingTab(this.app, this));
    registerCommands(this);
    watchWorkspace(this, {
      bridge: this.bridge,
      eyes: this.eyes,
      toolbar: this.toolbar,
      mapLink: this.mapLink,
      resolver: this.resolver,
      catalog: this.catalog,
      ready: () => {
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
        this.upgradeCopies();
        if (this.data.tutorialVersion !== TOUR_VERSION) this.showTutorial();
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
      const note = this.characters.noteFor(portrait);
      if (note) this.store.setNote(portrait.id, note);
    }
    for (const portrait of this.store.get().portraits) {
      const path = this.characters.betterPicture(portrait);
      if (path !== portrait.path) this.store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source ?? portrait.path, notePath: portrait.notePath });
    }
    this.scenes.mapPaths((p) => this.characters.betterPicture(p));
  }

  /**
   * Forgets the originals found or chosen for Atlas tokens and the panel's small copies, and gives every
   * portrait on stage made from a token the picture its note or the vault offers now. Saved scenes keep theirs.
   */
  forgetImages(): void {
    this.data.originals = {};
    this.originals.invalidate();
    forgetThumbnails();
    for (const portrait of this.store.get().portraits) {
      const path = this.characters.freshPicture(portrait);
      if (path !== portrait.path) this.store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source, notePath: portrait.notePath });
    }
    this.requestSave();
    new Notice(t('notice.imagesForgotten'));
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

  setConditionValue(tokenId: string, conditionId: string, value: number): void {
    if (!this.mapLink.setConditionValue(tokenId, conditionId, value)) new Notice(t('notice.noMap'));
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

  /** The tour over Atlas's toolbar and the stage panel, as Atlas shows its own; seen once it ends, however. */
  showTutorial(): void {
    if (this.tour) return;
    const doc = this.app.workspace.containerEl.ownerDocument;
    const panelOpen = (): boolean => Array.from(doc.querySelectorAll<HTMLElement>('.aps-panel')).some((el) => el.offsetParent !== null);
    this.tour = new CoachTour(doc, tourSteps(() => this.openPanel(), panelOpen), t('tour.label'), () => {
      this.tour = null;
      if (this.data.tutorialVersion === TOUR_VERSION) return;
      this.data.tutorialVersion = TOUR_VERSION;
      this.requestSave();
    });
    this.tour.start();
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
}
