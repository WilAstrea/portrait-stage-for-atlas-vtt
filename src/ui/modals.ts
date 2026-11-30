import { FuzzySuggestModal, Modal, Setting, SuggestModal, type App, type TFile } from 'obsidian';
import { t } from '../i18n';
import { isImageFile } from '../images';
import type { Portrait, SavedScene } from '../stage/types';

/** Picks a vault image. */
export class ImagePickerModal extends FuzzySuggestModal<TFile> {
  constructor(app: App, private readonly onPick: (file: TFile) => void) {
    super(app);
    this.setPlaceholder(t('suggest.placeholder'));
  }

  getItems(): TFile[] {
    return this.app.vault.getFiles().filter((file) => isImageFile(file));
  }

  getItemText(file: TFile): string {
    return file.path;
  }

  onChooseItem(file: TFile): void {
    this.onPick(file);
  }
}

/** Picks a markdown note: the character's note a portrait is tied to. */
export class NotePickerModal extends FuzzySuggestModal<TFile> {
  constructor(app: App, private readonly onPick: (file: TFile) => void) {
    super(app);
    this.setPlaceholder(t('suggest.note'));
  }

  getItems(): TFile[] {
    return this.app.vault.getMarkdownFiles().filter((file) => !file.path.startsWith('atlas-vtt/'));
  }

  getItemText(file: TFile): string {
    return file.path;
  }

  onChooseItem(file: TFile): void {
    this.onPick(file);
  }
}

/** Picks a portrait on stage, to give it another image. */
export class PortraitPickerModal extends SuggestModal<Portrait> {
  constructor(app: App, private readonly portraits: readonly Portrait[], private readonly onPick: (portrait: Portrait) => void) {
    super(app);
  }

  getSuggestions(query: string): Portrait[] {
    const q = query.toLowerCase();
    return [...this.portraits].sort((a, b) => a.slot - b.slot).filter((p) => p.name.toLowerCase().includes(q));
  }

  renderSuggestion(portrait: Portrait, el: HTMLElement): void {
    el.createDiv({ text: `${portrait.slot + 1}. ${portrait.name}` });
    el.createDiv({ text: portrait.path, cls: 'aps-muted' });
  }

  onChooseSuggestion(portrait: Portrait): void {
    this.onPick(portrait);
  }
}

/** Picks a saved scene. */
export class ScenePickerModal extends FuzzySuggestModal<SavedScene> {
  constructor(app: App, private readonly scenes: readonly SavedScene[], private readonly onPick: (scene: SavedScene) => void) {
    super(app);
  }

  getItems(): SavedScene[] {
    return [...this.scenes];
  }

  getItemText(scene: SavedScene): string {
    return scene.name;
  }

  onChooseItem(scene: SavedScene): void {
    this.onPick(scene);
  }
}

/** Asks for one line of text: a scene's name. */
export class TextPromptModal extends Modal {
  private value: string;

  constructor(app: App, private readonly title: string, initial: string, private readonly onSubmit: (value: string) => void) {
    super(app);
    this.value = initial;
  }

  onOpen(): void {
    this.titleEl.setText(this.title);
    const submit = (): void => {
      if (this.value.trim() === '') return;
      this.close();
      this.onSubmit(this.value.trim());
    };
    new Setting(this.contentEl).addText((text) => {
      text.setValue(this.value).onChange((value) => (this.value = value));
      text.inputEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          submit();
        }
      });
      window.setTimeout(() => text.inputEl.select(), 0);
    });
    new Setting(this.contentEl)
      .addButton((button) => button.setButtonText(t('common.cancel')).onClick(() => this.close()))
      .addButton((button) => button.setButtonText(t('common.ok')).setCta().onClick(submit));
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

/** Asks before something that cannot be undone. */
export class ConfirmModal extends Modal {
  constructor(app: App, private readonly question: string, private readonly onConfirm: () => void) {
    super(app);
  }

  onOpen(): void {
    this.contentEl.createEl('p', { text: this.question });
    new Setting(this.contentEl)
      .addButton((button) => button.setButtonText(t('common.cancel')).onClick(() => this.close()))
      .addButton((button) =>
        button
          .setButtonText(t('common.ok'))
          .setDestructive()
          .onClick(() => {
            this.close();
            this.onConfirm();
          }),
      );
  }

  onClose(): void {
    this.contentEl.empty();
  }
}
