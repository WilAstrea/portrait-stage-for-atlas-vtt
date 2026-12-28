import { Notice, type App, type Menu, type Plugin, type TAbstractFile } from 'obsidian';
import { t } from './i18n';
import { isImageFile } from './images';
import type { SceneLibrary } from './stage/SceneLibrary';
import type { StageStore } from './stage/StageStore';
import { MAX_PLACES, type SavedScene } from './stage/types';
import type { FightHost } from './ui/combatSection';
import { tellLaunch } from './ui/initiativeSection';
import { PortraitPickerModal, ScenePickerModal } from './ui/modals';

/** What the commands and menus need of the plugin. */
export interface CommandHost extends Plugin {
  readonly store: StageStore;
  readonly scenes: SceneLibrary;
  openPanel(): Promise<void>;
  openSidebar(): Promise<void>;
  showTutorial(): void;
  bringProtagonists(): Promise<void>;
  saveScene(): void;
  loadScene(scene: SavedScene): void;
  readonly fight: FightHost;
  narrativeOn(): boolean;
  setNarrative(on: boolean): void;
  forgetImages(): void;
}

/** The command palette's stage commands (each can take a hotkey) and the image file menu. */
export function registerCommands(host: CommandHost): void {
  const { store } = host;
  const command = (id: string, name: string, callback: () => void): void => void host.addCommand({ id, name, callback });
  command('open-panel', t('command.open'), () => void host.openPanel());
  command('open-sidebar', t('command.openSidebar'), () => void host.openSidebar());
  command('tutorial', t('command.tour'), () => host.showTutorial());
  command('clear', t('command.clear'), () => store.clear());
  command('cinema', t('command.cinema'), () => store.setEffect('cinema', !store.get().effects.cinema));
  command('blur', t('command.blur'), () => store.setEffect('blur', !store.get().effects.blur));
  command('rain', t('command.rain'), () => store.setWeather(store.get().effects.weather === 'rain' ? 'scene' : 'rain'));
  command('light', t('command.light'), () => store.setEffect('light', !store.get().effects.light));
  command('turn-portrait', t('effects.turnPortrait'), () => store.setEffect('turnPortrait', !store.get().effects.turnPortrait));
  command('narrative-fight', t('command.narrative'), () => host.setNarrative(!host.narrativeOn()));
  command('launch-initiative', t('initiative.launch'), () => tellLaunch(host.fight.initiative.launch()));
  command('next-turn', t('initiative.next'), () => host.fight.initiative.next());
  command('previous-turn', t('initiative.previous'), () => host.fight.initiative.previous());
  command('shake', t('command.shake'), () => store.pulse({ kind: 'shake' }));
  command('flash', t('command.flash'), () => store.pulse({ kind: 'flash', color: 'white' }));
  command('flash-red', t('command.flashRed'), () => store.pulse({ kind: 'flash', color: 'red' }));
  command('protagonists', t('command.protagonists'), () => void host.bringProtagonists());
  command('bench-all', t('command.benchAll'), () => store.benchAll(!store.get().portraits.every((p) => p.benched)));
  command('save-scene', t('command.saveScene'), () => host.saveScene());
  command('load-scene', t('command.loadScene'), () => new ScenePickerModal(host.app, host.scenes.list(), (scene) => host.loadScene(scene)).open());
  command('toggle', t('command.toggle'), () => store.setVisible(!store.get().visible));
  command('forget-images', t('command.forgetImages'), () => host.forgetImages());
  command('clear-spotlight', t('command.clearSpotlight'), () => store.clearSpotlight());
  for (const additive of [false, true]) {
    for (let slot = 0; slot < MAX_PLACES; slot++) {
      host.addCommand({
        id: `${additive ? 'add-' : ''}spotlight-${slot + 1}`,
        name: t(additive ? 'command.addSpotlight' : 'command.spotlight', { n: slot + 1 }),
        checkCallback: (checking) => {
          const portrait = store.get().portraits.find((p) => p.slot === slot);
          if (!portrait) return false;
          if (!checking) store.spotlight(portrait.id, additive);
          return true;
        },
      });
    }
  }
  host.registerEvent(host.app.workspace.on('file-menu', (menu, file) => addFileItems(host.app, store, menu, file)));
}

function addFileItems(app: App, store: StageStore, menu: Menu, file: TAbstractFile): void {
  if (!isImageFile(file)) return;
  const shown = store.isShown(file.path);
  menu.addItem((item) =>
    item
      .setSection('atlas-portrait-stage')
      .setTitle(shown ? t('menu.hide') : t('menu.show'))
      .setIcon(shown ? 'eye-off' : 'eye')
      .onClick(() => {
        if (store.toggle({ path: file.path, name: file.basename }) === 'full') new Notice(t('notice.full', { max: MAX_PLACES }));
      }),
  );
  const portraits = store.get().portraits;
  if (shown || portraits.length === 0) return;
  menu.addItem((item) =>
    item
      .setSection('atlas-portrait-stage')
      .setTitle(t('action.replace'))
      .setIcon('replace')
      .onClick(() => new PortraitPickerModal(app, portraits, (p) => store.replaceImage(p.id, { path: file.path, name: p.name })).open()),
  );
}
