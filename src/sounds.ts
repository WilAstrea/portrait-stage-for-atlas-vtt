import { FuzzySuggestModal, TFile, type App } from 'obsidian';
import { t } from './i18n';
import type { SoundEvent, SoundSettings } from './settings';
import type { StageStore } from './stage/StageStore';
import type { StageState } from './stage/types';

const AUDIO_EXTENSIONS = new Set(['mp3', 'ogg', 'oga', 'wav', 'm4a', 'flac', 'webm', 'opus']);

export const isAudioFile = (file: unknown): file is TFile => file instanceof TFile && AUDIO_EXTENSIONS.has(file.extension.toLowerCase());

/**
 * Plays the stage's sounds on this device: at an in-person table its speakers are the room's. What
 * happened is read from the change of the stage (who entered, who left, who took the spotlight, whose
 * emotion changed) and from the one-shot effects.
 */
export class StageSounds {
  private previous: StageState;
  private readonly stops: Array<() => void>;

  constructor(private readonly app: App, store: StageStore, private readonly settings: () => SoundSettings) {
    this.previous = store.get();
    this.stops = [
      store.subscribe((state) => {
        this.heard(this.previous, state);
        this.previous = state;
      }),
      store.onPulse((pulse) => this.play(pulse.kind)),
    ];
  }

  destroy(): void {
    this.stops.forEach((stop) => stop());
  }

  play(event: SoundEvent): void {
    const settings = this.settings();
    const file = this.app.vault.getAbstractFileByPath(settings[event]);
    if (!isAudioFile(file)) return;
    const audio = new Audio(this.app.vault.getResourcePath(file));
    audio.volume = settings.volume / 100;
    void audio.play().catch(() => undefined);
  }

  /** One sound per change, the most telling one: an entrance before a spotlight before an emotion. */
  private heard(before: StageState, after: StageState): void {
    const old = new Map(before.portraits.map((p) => [p.id, p]));
    const now = new Set(after.portraits.map((p) => p.id));
    if (after.portraits.some((p) => !old.has(p.id))) return this.play('enter');
    if (before.portraits.some((p) => !now.has(p.id))) return this.play('exit');
    if (after.portraits.some((p) => p.spotlight && !old.get(p.id)?.spotlight)) return this.play('spotlight');
    if (after.portraits.some((p) => p.emotion !== null && p.emotion !== old.get(p.id)?.emotion)) return this.play('emotion');
  }
}

/** Picks an audio file of the vault. */
export class AudioPickerModal extends FuzzySuggestModal<TFile> {
  constructor(app: App, private readonly onPick: (file: TFile) => void) {
    super(app);
    this.setPlaceholder(t('suggest.audio'));
  }

  getItems(): TFile[] {
    return this.app.vault.getFiles().filter((file) => isAudioFile(file));
  }

  getItemText(file: TFile): string {
    return file.path;
  }

  onChooseItem(file: TFile): void {
    this.onPick(file);
  }
}
