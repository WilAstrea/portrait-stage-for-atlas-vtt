import { PluginSettingTab, Setting, type App, type Plugin } from 'obsidian';
import { AudioPickerModal } from './sounds';
import { t } from './i18n';
import { readScenes } from './stage/stageState';
import { DEFAULT_LOOK, type EntranceStyle, type ImagePrefs, type LayoutMode, type SavedScene, type StageLook, type StageState } from './stage/types';

export interface PluginData {
  look: StageLook;
  eyeButton: boolean;
  stage: StageState | null;
  imagePrefs: Record<string, ImagePrefs>;
  /** Whether the first-run tutorial was shown. */
  tutorialSeen: boolean;
  /** The Atlas tag that marks the party's tokens. */
  protagonistTag: string;
  scenes: SavedScene[];
  /** Look for the full-quality original of an Atlas token (Atlas keeps a 400 px copy). */
  findOriginals: boolean;
  /** Originals the GM chose by hand, by the Atlas token copy's path. */
  originals: Record<string, string>;
  sounds: SoundSettings;
  /** The turn of Atlas's fight moves the spotlight. */
  initiativeLink: boolean;
  /** A turn holder not on stage is brought in. */
  turnBringsIn: boolean;
}

/** Sounds played on this device (the table's speakers) when something happens on stage; '' plays none. */
export interface SoundSettings {
  enter: string;
  exit: string;
  spotlight: string;
  emotion: string;
  shake: string;
  flash: string;
  /** 0–100. */
  volume: number;
}

export const SOUND_EVENTS = ['enter', 'exit', 'spotlight', 'emotion', 'shake', 'flash'] as const;
export type SoundEvent = (typeof SOUND_EVENTS)[number];

export const DEFAULT_PROTAGONIST_TAG = 'Protagonista';

const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

/** Stored data, with defaults for anything missing or broken. */
export function readData(raw: unknown): PluginData {
  const data = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const look = (typeof data.look === 'object' && data.look !== null ? data.look : {}) as Record<string, unknown>;
  const merged: StageLook = { ...DEFAULT_LOOK };
  for (const key of ['heightPct', 'bottomPct', 'edgePct', 'spacingPct', 'dimPct', 'durationMs', 'benchDropPct', 'vignettePct', 'blurPx'] as const) {
    const value = look[key];
    if (isNumber(value)) merged[key] = value;
  }
  if (look.layout === 'sides' || look.layout === 'spread') merged.layout = look.layout;
  if (typeof look.spotlightFront === 'boolean') merged.spotlightFront = look.spotlightFront;
  if (typeof look.spotlightCinema === 'boolean') merged.spotlightCinema = look.spotlightCinema;
  if (look.hpMode === 'turn' || look.hpMode === 'always' || look.hpMode === 'never') merged.hpMode = look.hpMode;
  if (look.entrance === 'slide' || look.entrance === 'fade' || look.entrance === 'rise') merged.entrance = look.entrance;
  const prefs: Record<string, ImagePrefs> = {};
  if (typeof data.imagePrefs === 'object' && data.imagePrefs !== null) {
    for (const [path, value] of Object.entries(data.imagePrefs as Record<string, unknown>)) {
      const p = value as Partial<ImagePrefs> | null;
      if (p && isNumber(p.scale)) prefs[path] = { scale: p.scale, flipped: p.flipped === true };
    }
  }
  return {
    look: merged,
    eyeButton: data.eyeButton !== false,
    stage: (data.stage as StageState | undefined) ?? null,
    imagePrefs: prefs,
    tutorialSeen: data.tutorialSeen === true,
    protagonistTag: typeof data.protagonistTag === 'string' && data.protagonistTag.trim() !== '' ? data.protagonistTag : DEFAULT_PROTAGONIST_TAG,
    scenes: readScenes(data.scenes),
    findOriginals: data.findOriginals !== false,
    originals: readStringMap(data.originals),
    sounds: readSounds(data.sounds),
    initiativeLink: data.initiativeLink !== false,
    turnBringsIn: data.turnBringsIn === true,
  };
}

function readStringMap(value: unknown): Record<string, string> {
  const map: Record<string, string> = {};
  if (typeof value !== 'object' || value === null) return map;
  for (const [key, path] of Object.entries(value as Record<string, unknown>)) if (typeof path === 'string') map[key] = path;
  return map;
}

function readSounds(value: unknown): SoundSettings {
  const raw = (typeof value === 'object' && value !== null ? value : {}) as Record<string, unknown>;
  const sounds: SoundSettings = { enter: '', exit: '', spotlight: '', emotion: '', shake: '', flash: '', volume: 70 };
  for (const event of SOUND_EVENTS) {
    const path = raw[event];
    if (typeof path === 'string') sounds[event] = path;
  }
  if (isNumber(raw.volume)) sounds.volume = Math.min(100, Math.max(0, raw.volume));
  return sounds;
}

export interface SettingsHost extends Plugin {
  data: PluginData;
  /** Saves and passes the new look and switches to whoever draws them. */
  settingsChanged(): void;
  showTutorial(): void;
  playSound(event: SoundEvent): void;
}

export class StageSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly host: SettingsHost) {
    super(app, host);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    const look = this.host.data.look;
    const changed = (): void => this.host.settingsChanged();

    new Setting(containerEl)
      .setName(t('settings.layout'))
      .setDesc(t('settings.layout.desc'))
      .addDropdown((dropdown) =>
        dropdown
          .addOption('sides', t('settings.layout.sides'))
          .addOption('spread', t('settings.layout.spread'))
          .setValue(look.layout)
          .onChange((value) => {
            look.layout = value as LayoutMode;
            changed();
          }),
      );

    const slider = (name: Parameters<typeof t>[0], desc: Parameters<typeof t>[0], key: keyof StageLook, min: number, max: number, step: number): void => {
      new Setting(containerEl)
        .setName(t(name))
        .setDesc(t(desc))
        .addSlider((s) =>
          s
            .setLimits(min, max, step)
            .setValue(look[key] as number)
            .setDynamicTooltip()
            .onChange((value) => {
              (look[key] as number) = value;
              changed();
            }),
        );
    };
    slider('settings.height', 'settings.height.desc', 'heightPct', 30, 120, 1);
    slider('settings.bottom', 'settings.bottom.desc', 'bottomPct', -40, 40, 1);
    slider('settings.edge', 'settings.edge.desc', 'edgePct', 0, 30, 1);
    slider('settings.spacing', 'settings.spacing.desc', 'spacingPct', 4, 25, 0.5);
    slider('settings.dim', 'settings.dim.desc', 'dimPct', 10, 100, 1);
    new Setting(containerEl)
      .setName(t('settings.spotlightFront'))
      .setDesc(t('settings.spotlightFront.desc'))
      .addToggle((toggle) =>
        toggle.setValue(look.spotlightFront).onChange((value) => {
          look.spotlightFront = value;
          changed();
        }),
      );

    new Setting(containerEl).setName(t('settings.entrance')).addDropdown((dropdown) =>
      dropdown
        .addOption('slide', t('settings.entrance.slide'))
        .addOption('fade', t('settings.entrance.fade'))
        .addOption('rise', t('settings.entrance.rise'))
        .setValue(look.entrance)
        .onChange((value) => {
          look.entrance = value as EntranceStyle;
          changed();
        }),
    );
    slider('settings.duration', 'settings.duration.desc', 'durationMs', 100, 1500, 50);
    new Setting(containerEl)
      .setName(t('settings.spotlightCinema'))
      .setDesc(t('settings.spotlightCinema.desc'))
      .addToggle((toggle) =>
        toggle.setValue(look.spotlightCinema).onChange((value) => {
          look.spotlightCinema = value;
          changed();
        }),
      );
    slider('settings.benchDrop', 'settings.benchDrop.desc', 'benchDropPct', 0, 30, 1);
    slider('settings.vignette', 'settings.vignette.desc', 'vignettePct', 0, 90, 5);
    slider('settings.blur', 'settings.blur.desc', 'blurPx', 1, 20, 1);

    new Setting(containerEl)
      .setName(t('settings.originals'))
      .setDesc(t('settings.originals.desc'))
      .addToggle((toggle) =>
        toggle.setValue(this.host.data.findOriginals).onChange((value) => {
          this.host.data.findOriginals = value;
          changed();
        }),
      );

    new Setting(containerEl)
      .setName(t('settings.protagonistTag'))
      .setDesc(t('settings.protagonistTag.desc'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_PROTAGONIST_TAG)
          .setValue(this.host.data.protagonistTag)
          .onChange((value) => {
            this.host.data.protagonistTag = value.trim() || DEFAULT_PROTAGONIST_TAG;
            changed();
          }),
      );

    new Setting(containerEl)
      .setName(t('settings.eye'))
      .setDesc(t('settings.eye.desc'))
      .addToggle((toggle) =>
        toggle.setValue(this.host.data.eyeButton).onChange((value) => {
          this.host.data.eyeButton = value;
          changed();
        }),
      );

    this.drawInitiative(containerEl);
    this.drawSounds(containerEl);

    new Setting(containerEl)
      .setName(t('settings.tour'))
      .setDesc(t('settings.tour.desc'))
      .addButton((button) => button.setButtonText(t('settings.tour.button')).onClick(() => this.host.showTutorial()));
  }

  private drawInitiative(containerEl: HTMLElement): void {
    const data = this.host.data;
    const changed = (): void => this.host.settingsChanged();
    new Setting(containerEl).setName(t('settings.fight')).setHeading();
    new Setting(containerEl)
      .setName(t('settings.initiative'))
      .setDesc(t('settings.initiative.desc'))
      .addToggle((toggle) =>
        toggle.setValue(data.initiativeLink).onChange((value) => {
          data.initiativeLink = value;
          changed();
        }),
      );
    new Setting(containerEl)
      .setName(t('settings.turnBringsIn'))
      .setDesc(t('settings.turnBringsIn.desc'))
      .addToggle((toggle) =>
        toggle.setValue(data.turnBringsIn).onChange((value) => {
          data.turnBringsIn = value;
          changed();
        }),
      );
    new Setting(containerEl)
      .setName(t('settings.hpMode'))
      .setDesc(t('settings.hpMode.desc'))
      .addDropdown((dropdown) =>
        dropdown
          .addOption('turn', t('settings.hpMode.turn'))
          .addOption('always', t('settings.hpMode.always'))
          .addOption('never', t('settings.hpMode.never'))
          .setValue(data.look.hpMode)
          .onChange((value) => {
            data.look.hpMode = value as typeof data.look.hpMode;
            changed();
          }),
      );
  }

  private drawSounds(containerEl: HTMLElement): void {
    const sounds = this.host.data.sounds;
    new Setting(containerEl).setName(t('settings.sounds')).setDesc(t('settings.sounds.desc')).setHeading();
    for (const event of SOUND_EVENTS) {
      new Setting(containerEl)
        .setName(t(`sound.${event}`))
        .addText((text) =>
          text
            .setPlaceholder(t('settings.sounds.none'))
            .setValue(sounds[event])
            .onChange((value) => {
              sounds[event] = value.trim();
              this.host.settingsChanged();
            }),
        )
        .addExtraButton((button) =>
          button
            .setIcon('folder-open')
            .setTooltip(t('settings.sounds.pick'))
            .onClick(() =>
              new AudioPickerModal(this.app, (file) => {
                sounds[event] = file.path;
                this.host.settingsChanged();
                this.display();
              }).open(),
            ),
        )
        .addExtraButton((button) => button.setIcon('play').setTooltip(t('settings.sounds.test')).onClick(() => this.host.playSound(event)));
    }
    new Setting(containerEl).setName(t('settings.sounds.volume')).addSlider((slider) =>
      slider
        .setLimits(0, 100, 5)
        .setValue(sounds.volume)
        .setDynamicTooltip()
        .onChange((value) => {
          sounds.volume = value;
          this.host.settingsChanged();
        }),
    );
  }
}
