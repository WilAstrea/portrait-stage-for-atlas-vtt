import { debounce, Notice, Plugin, TFile } from 'obsidian';
import { AssetManagerEyes } from './atlas/AssetManagerEyes';
import { AtlasToolbar } from './atlas/AtlasToolbar';
import { AtlasAssetResolver } from './atlas/atlasAssets';
import { AtlasMapLink } from './atlas/AtlasMapLink';
import type { Combatant } from './atlas/atlasMap';
import { ConditionCatalog } from './atlas/conditionCatalog';
import { HealthBook } from './atlas/HealthBook';
import { knowFileSizes, OriginalFinder } from './atlas/originals';
import { PlayerWindowBridge } from './atlas/PlayerWindowBridge';
import { t } from './i18n';
import { imageUrl, isImageFile } from './images';
import { registerCommands, type CommandHost } from './commands';
import { readData, type PluginData, type SoundEvent } from './data';
import { mapLinkOptions } from './mapLinkOptions';
import { refreshPictures, upgradeCopies } from './notes/artUpkeep';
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
  private health!: HealthBook;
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
    this.health = new HealthBook(this.data.health, () => this.requestSave());
    this.mapLink = new AtlasMapLink(this.app, this.store, this.catalog, this.health, mapLinkOptions({
      data: this.data,
      characters: this.characters,
      notes,
      resolver: this.resolver,
      originals: this.originals,
      panelOpen: () => this.panelOpen(),
      save: () => this.requestSave(),
    }));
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
          noteMoved: (from, to) => this.health.rename(from, to),
          originalsChosen: () => this.data.originals,
          artMayChange: () => {
            upgradeCopies(this.store, this.scenes, this.characters);
            this.mapLink.refresh();
          },
        });
        upgradeCopies(this.store, this.scenes, this.characters);
        if (this.data.tutorialVersion !== TOUR_VERSION) this.showTutorial();
      },
    });
  }

  onunload(): void {
    void this.persist();
  }

  /**
   * Forgets the originals found or chosen for Atlas tokens and the panel's small copies, and gives every
   * portrait on stage made from a token the picture its note or the vault offers now. Saved scenes keep theirs.
   */
  forgetImages(): void {
    this.data.originals = {};
    this.originals.invalidate();
    forgetThumbnails();
    refreshPictures(this.store, this.characters);
    this.requestSave();
    new Notice(t('notice.imagesForgotten'));
  }

  playSound(event: SoundEvent): void {
    this.sounds.play(event);
  }

  combatants(): Combatant[] {
    return this.mapLink.combatants();
  }

  changeHp(key: string, delta: number): boolean {
    return this.mapLink.changeHp(key, delta);
  }

  setHealth(key: string, current: number, max: number): boolean {
    return this.mapLink.setHealth(key, current, max);
  }

  narrativeOn(): boolean {
    return this.mapLink.narrativeOn();
  }

  setNarrative(on: boolean): void {
    if (!this.mapLink.setNarrative(on)) new Notice(t('notice.noMap'));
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
    this.tour = new CoachTour(doc, tourSteps(() => this.openPanel(), () => this.panelOpen()), t('tour.label'), () => {
      this.tour = null;
      if (this.data.tutorialVersion === TOUR_VERSION) return;
      this.data.tutorialVersion = TOUR_VERSION;
      this.requestSave();
    });
    this.tour.start();
  }

  settingsChanged(): void {
    this.bridge.setLook({ ...this.data.look });
    upgradeCopies(this.store, this.scenes, this.characters);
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

  /** Whether the GM has the panel in sight, over the map or in the sidebar. */
  private panelOpen(): boolean {
    const doc = this.app.workspace.containerEl.ownerDocument;
    return Array.from(doc.querySelectorAll<HTMLElement>('.aps-panel')).some((el) => el.offsetParent !== null);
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
