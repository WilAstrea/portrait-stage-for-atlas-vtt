import { FuzzySuggestModal, type App, type FuzzyMatch } from 'obsidian';
import type { StatblockEntry, Statblocks } from '../atlas/Statblocks';
import { t } from '../i18n';

/** Picks a statblock note, by its creature's name or its path. */
export class StatblockPickerModal extends FuzzySuggestModal<StatblockEntry> {
  private entries: StatblockEntry[];

  constructor(app: App, private readonly statblocks: Statblocks, private readonly onPick: (entry: StatblockEntry) => void) {
    super(app);
    this.setPlaceholder(t('suggest.statblock'));
    this.emptyStateText = t('suggest.statblock.none');
    this.entries = statblocks.known();
  }

  onOpen(): void {
    void super.onOpen();
    // Statblocks written as a block in a note show up once those notes are read.
    void this.statblocks.loadAll().then(() => {
      const entries = this.statblocks.known();
      if (entries.length === this.entries.length) return;
      this.entries = entries;
      this.inputEl.dispatchEvent(new Event('input'));
    });
  }

  getItems(): StatblockEntry[] {
    return this.entries;
  }

  getItemText({ name, path }: StatblockEntry): string {
    return `${name} ${path}`;
  }

  renderSuggestion({ item }: FuzzyMatch<StatblockEntry>, el: HTMLElement): void {
    el.createDiv({ text: item.name });
    el.createDiv({ text: item.path, cls: 'aps-muted' });
  }

  onChooseItem(entry: StatblockEntry): void {
    this.onPick(entry);
  }
}
