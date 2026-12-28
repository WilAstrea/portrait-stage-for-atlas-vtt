import { PluginSettingTab, type App, type Plugin, type Setting, type SettingDefinition, type SettingDefinitionItem } from 'obsidian';
import { DEFAULT_PORTRAIT_FIELD, DEFAULT_PROTAGONIST_TAG, SOUND_EVENTS, type PluginData, type SoundEvent } from './data';
import { t, type Key } from './i18n';
import { AudioPickerModal } from './sounds';
import type { StageLook } from './stage/types';

export interface SettingsHost extends Plugin {
  data: PluginData;
  /** Saves and passes the new look and switches to whoever draws them. */
  settingsChanged(): void;
  showTutorial(): void;
  forgetImages(): void;
  playSound(event: SoundEvent): void;
}

type DataKey = 'findOriginals' | 'protagonistTag' | 'eyeButton' | 'portraitField' | 'initiativeLink' | 'fightArranges';
/** Control keys: `look.<field>` for the stage's look, `data.<field>` for the rest, `volume` for the sounds' volume. */
type ControlKey = `look.${keyof StageLook}` | `data.${DataKey}` | 'volume';

/** Text settings that fall back to their default when emptied. */
const TEXT_DEFAULTS: Partial<Record<ControlKey, string>> = {
  'data.protagonistTag': DEFAULT_PROTAGONIST_TAG,
  'data.portraitField': DEFAULT_PORTRAIT_FIELD,
};

/**
 * The plugin's settings, declared so Obsidian draws them and finds them in its settings search. Every
 * change is saved and reaches the stage at once.
 */
export class StageSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly host: SettingsHost) {
    super(app, host);
  }

  getControlValue(key: string): unknown {
    const data = this.host.data;
    const [scope, field] = key.split('.') as [string, string | undefined];
    if (scope === 'look' && field) return data.look[field as keyof StageLook];
    if (scope === 'data' && field) return data[field as DataKey];
    if (key === 'volume') return data.sounds.volume;
    return undefined;
  }

  setControlValue(key: string, value: unknown): void {
    const data = this.host.data;
    const [scope, field] = key.split('.') as [string, string | undefined];
    const fallback = TEXT_DEFAULTS[key as ControlKey];
    const stored = fallback !== undefined && typeof value === 'string' ? value.trim() || fallback : value;
    if (scope === 'look' && field) (data.look as unknown as Record<string, unknown>)[field] = stored;
    else if (scope === 'data' && field) (data as unknown as Record<string, unknown>)[field] = stored;
    else if (key === 'volume' && typeof value === 'number') data.sounds.volume = value;
    this.host.settingsChanged();
  }

  getSettingDefinitions(): SettingDefinitionItem<ControlKey>[] {
    return [
      { type: 'group', items: this.stageItems() },
      { type: 'group', heading: t('settings.notes'), items: [this.text('data.portraitField', 'settings.portraitField')] },
      { type: 'group', heading: t('settings.fight'), items: this.fightItems() },
      { type: 'group', heading: t('settings.sounds'), items: this.soundItems() },
      {
        name: t('settings.forgetImages'),
        desc: t('settings.forgetImages.desc'),
        action: () => this.host.forgetImages(),
      },
      {
        name: t('settings.tour'),
        desc: t('settings.tour.desc'),
        action: () => this.host.showTutorial(),
      },
    ];
  }

  private stageItems(): SettingDefinition<ControlKey>[] {
    return [
      this.choice('look.layout', 'settings.layout', { sides: 'settings.layout.sides', spread: 'settings.layout.spread' }),
      this.slider('look.heightPct', 'settings.height', 30, 120, 1),
      this.slider('look.bottomPct', 'settings.bottom', -40, 40, 1),
      this.slider('look.edgePct', 'settings.edge', 0, 30, 1),
      this.slider('look.spacingPct', 'settings.spacing', 4, 25, 0.5),
      this.slider('look.dimPct', 'settings.dim', 10, 100, 1),
      this.toggle('look.spotlightFront', 'settings.spotlightFront'),
      this.choice('look.entrance', 'settings.entrance', { slide: 'settings.entrance.slide', fade: 'settings.entrance.fade', rise: 'settings.entrance.rise' }, false),
      this.slider('look.durationMs', 'settings.duration', 100, 1500, 50),
      this.toggle('look.spotlightCinema', 'settings.spotlightCinema'),
      this.slider('look.benchDropPct', 'settings.benchDrop', 0, 30, 1),
      this.slider('look.vignettePct', 'settings.vignette', 0, 90, 5),
      this.slider('look.blurPx', 'settings.blur', 1, 20, 1),
      this.toggle('data.findOriginals', 'settings.originals'),
      this.text('data.protagonistTag', 'settings.protagonistTag'),
      this.toggle('data.eyeButton', 'settings.eye'),
    ];
  }

  private fightItems(): SettingDefinition<ControlKey>[] {
    return [
      this.toggle('data.initiativeLink', 'settings.initiative'),
      this.toggle('data.fightArranges', 'settings.fightArranges'),
      this.choice('look.hpMode', 'settings.hpMode', { turn: 'settings.hpMode.turn', always: 'settings.hpMode.always', never: 'settings.hpMode.never' }),
      this.choice('look.showcaseSide', 'settings.showcaseSide', { left: 'settings.side.left', right: 'settings.side.right' }),
      this.slider('look.showcaseHeightPct', 'settings.showcaseHeight', 40, 100, 5),
      this.choice('look.showcaseWho', 'settings.showcaseWho', { all: 'settings.showcaseWho.all', players: 'settings.showcaseWho.players' }),
    ];
  }

  private soundItems(): SettingDefinition<ControlKey>[] {
    const sounds = this.host.data.sounds;
    const rows: SettingDefinition<ControlKey>[] = SOUND_EVENTS.map((event, index) => ({
      name: t(`sound.${event}`),
      // What the sounds are for, said once at the top of the group.
      desc: index === 0 ? t('settings.sounds.desc') : undefined,
      render: (setting: Setting) => {
        setting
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
                  this.update();
                }).open(),
              ),
          )
          .addExtraButton((button) => button.setIcon('play').setTooltip(t('settings.sounds.test')).onClick(() => this.host.playSound(event)));
      },
    }));
    rows.push({ name: t('settings.sounds.volume'), control: { type: 'slider', key: 'volume', min: 0, max: 100, step: 5 } });
    return rows;
  }

  /** The description key of a setting is its name's, with `.desc`, when the translations have one. */
  private named(name: Key, described = true): { name: string; desc?: string } {
    return described ? { name: t(name), desc: t(`${name}.desc` as Key) } : { name: t(name) };
  }

  private slider(key: `look.${keyof StageLook}`, name: Key, min: number, max: number, step: number): SettingDefinition<ControlKey> {
    return { ...this.named(name), control: { type: 'slider', key, min, max, step } };
  }

  private toggle(key: ControlKey, name: Key): SettingDefinition<ControlKey> {
    return { ...this.named(name), control: { type: 'toggle', key } };
  }

  private text(key: ControlKey, name: Key): SettingDefinition<ControlKey> {
    return { ...this.named(name), control: { type: 'text', key, placeholder: TEXT_DEFAULTS[key] } };
  }

  private choice(key: ControlKey, name: Key, options: Record<string, Key>, described = true): SettingDefinition<ControlKey> {
    const labels = Object.fromEntries(Object.entries(options).map(([value, label]) => [value, t(label)]));
    return { ...this.named(name, described), control: { type: 'dropdown', key, options: labels } };
  }
}
