import { Notice, type App } from 'obsidian';
import { t } from '../i18n';
import { isImageFile } from '../images';
import { ConfirmModal, TextPromptModal } from '../ui/modals';
import type { SceneLibrary } from './SceneLibrary';
import type { StageStore } from './StageStore';
import type { SavedScene } from './types';

/** Saving, updating and loading scenes, with the GM's prompts and notices. */
export class SceneActions {
  constructor(private readonly app: App, private readonly store: StageStore, private readonly scenes: SceneLibrary) {}

  save(): void {
    const save = (): void =>
      new TextPromptModal(this.app, t('scenes.prompt'), '', (name) => {
        const result = this.scenes.save(name, this.store.scene(), this.store.get().places);
        new Notice(t(result === 'created' ? 'scenes.saved' : 'scenes.replaced', { name }));
      }).open();
    if (this.store.get().portraits.length === 0) new ConfirmModal(this.app, t('scenes.confirmEmpty'), save).open();
    else save();
  }

  update(scene: SavedScene): void {
    this.scenes.update(scene.id, this.store.scene(), this.store.get().places);
    new Notice(t('scenes.replaced', { name: scene.name }));
  }

  /** The stage as the scene arranges it; images deleted since it was saved are left out. */
  load(scene: SavedScene): void {
    const present = scene.portraits.filter((p) => isImageFile(this.app.vault.getAbstractFileByPath(p.path)));
    const missing = scene.portraits.length - present.length;
    if (missing > 0) new Notice(t('scenes.missing', { n: missing }));
    this.store.applyScene(present, scene.places);
  }
}
