import { FuzzySuggestModal, TFile, type App } from 'obsidian';
import { t } from './i18n';
import type { SoundEvent, SoundSettings } from './data';
import type { Pulse } from './stage/effects';
import type { StageStore } from './stage/StageStore';
import type { StageState } from './stage/types';

const AUDIO_EXTENSIONS = new Set(['mp3', 'ogg', 'oga', 'wav', 'm4a', 'flac', 'webm', 'opus']);

export const isAudioFile = (file: unknown): file is TFile => file instanceof TFile && AUDIO_EXTENSIONS.has(file.extension.toLowerCase());

/**
 * Plays the stage's sounds on this device: at an in-person table its speakers are the room's. What
 * happened is read from the change of the stage (who entered, who left, who took the spotlight, whose
 * who gained a condition) and from the one-shot effects: a blow or healing on a token the stage shows.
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
      store.onPulse((pulse) => {
        // A held shake sounds as it begins.
        if (pulse.kind !== 'shake' || pulse.hold !== 'end') this.play(soundOf(pulse));
      }),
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

  /** One sound per change, the most telling one: an entrance before a spotlight before a condition. */
  private heard(before: StageState, after: StageState): void {
    const old = new Map(before.portraits.map((p) => [p.id, p]));
    const now = new Set(after.portraits.map((p) => p.id));
    if (after.portraits.some((p) => !old.has(p.id))) return this.play('enter');
    if (before.portraits.some((p) => !now.has(p.id))) return this.play('exit');
    if (after.portraits.some((p) => p.spotlight && !old.get(p.id)?.spotlight)) return this.play('spotlight');
    const gained = (p: StageState['portraits'][number]): boolean => p.conditions.some((c) => !old.get(p.id)?.conditions.some((o) => o.id === c.id));
    // A portrait just tied to its token brings the conditions it had: no sound for those.
    if (after.portraits.some((p) => old.get(p.id)?.tokenId === p.tokenId && p.tokenId !== null && gained(p))) return this.play('condition');
    // Without a token, the portrait's own conditions tell: read from the stage's file at the start, they are not gained.
    if (after.portraits.some((p) => p.tokenId === null && Object.keys(p.ownConditions).some((id) => old.get(p.id)?.ownConditions[id] === undefined))) return this.play('condition');
  }
}

function soundOf(pulse: Pulse): SoundEvent {
  if (pulse.kind === 'hit') return pulse.amount < 0 ? 'damage' : 'heal';
  return pulse.kind;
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
