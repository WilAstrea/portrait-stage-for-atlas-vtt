import { Menu, Notice, type App } from 'obsidian';
import { t, type Key } from '../i18n';
import { FLASH_COLORS } from '../stage/effects';
import type { StageStore } from '../stage/StageStore';
import type { StageLook, StageState } from '../stage/types';
import { WEATHER_KINDS, type StageWeather } from '../stage/weather';
import type { Hold } from './holdButton';
import { ImagePickerModal } from './modals';
import { iconButton, textButton } from './panelParts';

export interface ToolbarContext {
  readonly app: App;
  readonly store: StageStore;
  readonly look: StageLook;
  /** Shakes while its button is held. */
  readonly shake: Hold;
  /** Opens or closes Atlas's asset manager; false when no map is open. */
  assetManager(): boolean;
  addImage(path: string): void;
  bringProtagonists(): Promise<void>;
  saveScene(): void;
}

/**
 * The panel's own controls, by how often a session needs them: who comes on stage and whether players see it;
 * then who is lit and what the stage does; last, behind ⋯, what empties it.
 */
export function drawToolbar(el: HTMLElement, state: StageState, ctx: ToolbarContext): void {
  const { store } = ctx;
  const { visible, portraits } = state;
  const anyone = portraits.length > 0;

  const bar = el.createDiv({ cls: 'aps-toolbar' });
  textButton(bar, 'users', t('action.protagonists'), () => void ctx.bringProtagonists(), 'mod-cta');
  const assets = iconButton(bar, 'image', t('action.assetManager'), () => {
    if (!ctx.assetManager()) new Notice(t('notice.noMap'));
  }, 'aps-atlas-button');
  assets.createSpan({ text: t('action.assetManager.short') });
  iconButton(bar, 'image-plus', t('action.add'), () => new ImagePickerModal(ctx.app, (file) => ctx.addImage(file.path)).open());
  const end = bar.createDiv({ cls: 'aps-toolbar-end' });
  iconButton(end, visible ? 'eye' : 'eye-off', visible ? t('action.hide') : t('action.show'), () => store.setVisible(!visible), 'aps-visible').toggleClass('is-warning', !visible);
  iconButton(end, 'more-horizontal', t('action.more'), (event) => {
    const allOut = anyone && portraits.every((p) => p.benched);
    const menu = new Menu();
    menu.addItem((item) => item.setIcon(allOut ? 'user-check' : 'user-minus').setTitle(allOut ? t('action.unbenchAll') : t('action.benchAll')).setDisabled(!anyone).onClick(() => store.benchAll(!allOut)));
    menu.addItem((item) => item.setIcon('save').setTitle(t('scenes.save')).onClick(() => ctx.saveScene()));
    menu.addSeparator();
    menu.addItem((item) => item.setIcon('log-out').setTitle(t('action.clearAll')).setWarning(true).setDisabled(!anyone).onClick(() => store.clear()));
    menu.showAtMouseEvent(event);
  });

  const row = el.createDiv({ cls: 'aps-icon-row' });
  const { cinema, blur, weather, light } = state.effects;
  const lit = portraits.some((p) => p.spotlight);
  iconButton(row, 'sun-dim', t('action.clearSpotlight'), () => store.clearSpotlight()).toggleClass('is-disabled', !lit);
  const effects = row.createDiv({ cls: 'aps-effects' });
  const autoCinema = !cinema && ctx.look.spotlightCinema && lit;
  const film = iconButton(effects, 'rectangle-horizontal', autoCinema ? t('effects.cinemaAuto') : t('effects.cinema'), () => store.setEffect('cinema', !cinema));
  film.toggleClass('is-active', cinema);
  film.toggleClass('is-auto', autoCinema);
  iconButton(effects, 'droplets', t('effects.blur'), () => store.setEffect('blur', !blur)).toggleClass('is-active', blur);
  const sky = iconButton(effects, 'cloud-rain', `${t('effects.weather')}: ${t(weatherName(weather))}`, (event) => weatherMenu(event, weather, store));
  // The scene's own weather passes over the figures while it has any.
  sky.toggleClass('is-active', weather !== 'scene' && weather !== 'none');
  sky.toggleClass('is-auto', weather === 'scene' && store.getSceneWeather() !== null);
  iconButton(effects, 'lightbulb', `${t('effects.light')}: ${t('effects.light.desc')}`, () => store.setEffect('light', !light)).toggleClass('is-active', light);
  const moments = row.createDiv({ cls: 'aps-effects' });
  ctx.shake.attach(iconButton(moments, 'vibrate', t('effects.shake.hold'), () => ctx.shake.click()));
  iconButton(moments, 'zap', t('effects.flash'), (event) => {
    const menu = new Menu();
    for (const color of FLASH_COLORS) menu.addItem((item) => item.setTitle(t(`flash.${color}`)).onClick(() => store.pulse({ kind: 'flash', color })));
    menu.showAtMouseEvent(event);
  });
}

const weatherName = (weather: StageWeather): Key => `weather.${weather}`;

const WEATHER_ICONS: Readonly<Record<StageWeather, string>> = {
  scene: 'map', none: 'ban', rain: 'cloud-rain', snow: 'snowflake', sand: 'wind', embers: 'flame', mist: 'cloud-fog', clouds: 'cloud',
};

function weatherMenu(event: MouseEvent, chosen: StageWeather, store: StageStore): void {
  const menu = new Menu();
  const add = (weather: StageWeather): void =>
    void menu.addItem((item) => item.setIcon(WEATHER_ICONS[weather]).setTitle(t(weatherName(weather))).setChecked(weather === chosen).onClick(() => store.setWeather(weather)));
  add('scene');
  add('none');
  menu.addSeparator();
  WEATHER_KINDS.forEach(add);
  menu.showAtMouseEvent(event);
}
