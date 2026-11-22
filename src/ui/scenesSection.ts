import type { App } from 'obsidian';
import { t } from '../i18n';
import type { SceneLibrary } from '../stage/SceneLibrary';
import type { SavedScene } from '../stage/types';
import { ConfirmModal, TextPromptModal } from './modals';
import { iconButton, textButton } from './panelParts';

export interface ScenesContext {
  readonly app: App;
  readonly scenes: SceneLibrary;
  saveScene(): void;
  loadScene(scene: SavedScene): void;
  /** Saves the stage as it is into an existing scene. */
  updateScene(scene: SavedScene): void;
}

/** The saved scenes under the stage: a press on one loads it. */
export function drawScenes(el: HTMLElement, ctx: ScenesContext): void {
  const section = el.createDiv({ cls: 'aps-scenes' });
  const header = section.createDiv({ cls: 'aps-scenes-header' });
  header.createEl('h4', { text: t('scenes.title') });
  textButton(header, 'save', t('scenes.save'), () => ctx.saveScene(), 'mod-cta');
  const scenes = ctx.scenes.list();
  if (scenes.length === 0) {
    section.createDiv({ cls: 'aps-empty', text: t('scenes.empty') });
    return;
  }
  const list = section.createDiv({ cls: 'aps-scene-list' });
  for (const scene of scenes) {
    const row = list.createDiv({ cls: 'aps-scene' });
    const load = row.createEl('button', { cls: 'aps-scene-load', attr: { 'aria-label': t('scenes.load') } });
    load.createSpan({ cls: 'aps-scene-name', text: scene.name });
    load.createSpan({ cls: 'aps-muted', text: t('scenes.count', { n: scene.portraits.length }) });
    load.addEventListener('click', () => ctx.loadScene(scene));
    const tools = row.createDiv({ cls: 'aps-scene-tools' });
    iconButton(tools, 'save', t('scenes.update'), () => ctx.updateScene(scene));
    iconButton(tools, 'pencil', t('scenes.rename'), () =>
      new TextPromptModal(ctx.app, t('scenes.rename'), scene.name, (name) => ctx.scenes.rename(scene.id, name)).open(),
    );
    iconButton(tools, 'trash-2', t('scenes.delete'), () =>
      new ConfirmModal(ctx.app, t('scenes.confirmDelete', { name: scene.name }), () => ctx.scenes.delete(scene.id)).open(),
    );
  }
}
