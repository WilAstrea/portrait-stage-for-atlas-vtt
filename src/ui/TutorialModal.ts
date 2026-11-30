import { Modal, setIcon, type App } from 'obsidian';
import { t, type Key } from '../i18n';

interface Step {
  readonly icon: string;
  readonly title: Key;
  /** Short lines, one idea each. */
  readonly lines: readonly Key[];
  /** The version that brought it: marked new for whoever saw the tour of an older one. */
  readonly since?: string;
}

/** The version of the tour: whoever saw an older one sees it again, from what is new. */
export const TOUR_VERSION = '0.6.0';

const STEPS: readonly Step[] = [
  { icon: 'drama', title: 'tour.1.title', lines: ['tour.1.a', 'tour.1.b', 'tour.1.c'] },
  { icon: 'eye', title: 'tour.2.title', lines: ['tour.2.a', 'tour.2.b', 'tour.2.c'] },
  { icon: 'sun', title: 'tour.3.title', lines: ['tour.3.a', 'tour.3.b', 'tour.3.c'] },
  { icon: 'layout-panel-left', title: 'tour.4.title', lines: ['tour.4.a', 'tour.4.b', 'tour.4.c'] },
  { icon: 'activity', title: 'tour.5.title', lines: ['tour.5.a', 'tour.5.b', 'tour.5.c'], since: '0.6.0' },
  { icon: 'swords', title: 'tour.6.title', lines: ['tour.6.a', 'tour.6.b', 'tour.6.c'], since: '0.6.0' },
  { icon: 'file-text', title: 'tour.7.title', lines: ['tour.7.a', 'tour.7.b', 'tour.7.c'], since: '0.6.0' },
  { icon: 'lightbulb', title: 'tour.8.title', lines: ['tour.8.a', 'tour.8.b', 'tour.8.c'] },
];

/** Whether version `a` comes before `b` (dotted numbers). */
function before(a: string, b: string): boolean {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d !== 0) return d < 0;
  }
  return false;
}

/**
 * A short tour of the stage, shown the first time the plugin starts and again from the settings or
 * the command palette. Closing it any way counts as seen.
 */
export class TutorialModal extends Modal {
  private step = 0;
  /** Whether the last step's button asked for the panel. */
  private openPanel = false;

  /**
   * @param seen the version of the tour last seen, '' for none: steps added since are marked new, and the
   * tour opens on the first of them.
   */
  constructor(app: App, private readonly seen: string, private readonly onDone: (openPanel: boolean) => void) {
    super(app);
    const first = seen ? STEPS.findIndex((step) => this.isNew(step)) : -1;
    if (first > 0) this.step = first;
  }

  private isNew(step: Step): boolean {
    return this.seen !== '' && step.since !== undefined && before(this.seen, step.since);
  }

  onOpen(): void {
    this.modalEl.addClass('aps-tour');
    this.titleEl.setText(t('tour.heading'));
    this.scope.register([], 'ArrowRight', () => this.go(1));
    this.scope.register([], 'ArrowLeft', () => this.go(-1));
    this.draw();
  }

  onClose(): void {
    this.contentEl.empty();
    this.onDone(this.openPanel);
  }

  private go(delta: number): void {
    const next = this.step + delta;
    if (next < 0 || next >= STEPS.length) return;
    this.step = next;
    this.draw();
  }

  private draw(): void {
    const step = STEPS[this.step];
    if (!step) return;
    const el = this.contentEl;
    el.empty();
    const body = el.createDiv({ cls: 'aps-tour-step' });
    const icon = body.createDiv({ cls: 'aps-tour-icon' });
    setIcon(icon, step.icon);
    const title = body.createEl('h3', { text: t(step.title) });
    if (this.isNew(step)) title.createSpan({ cls: 'aps-tour-new', text: t('tour.new') });
    const list = body.createEl('ul');
    for (const line of step.lines) list.createEl('li', { text: t(line) });

    const footer = el.createDiv({ cls: 'aps-tour-footer' });
    const dots = footer.createDiv({ cls: 'aps-tour-dots', attr: { 'aria-label': t('tour.progress', { n: this.step + 1, total: STEPS.length }) } });
    STEPS.forEach((_, index) => {
      const dot = dots.createEl('button', { cls: 'aps-tour-dot', attr: { 'aria-label': String(index + 1) } });
      dot.toggleClass('is-current', index === this.step);
      dot.addEventListener('click', () => this.go(index - this.step));
    });
    const buttons = footer.createDiv({ cls: 'aps-tour-buttons' });
    const last = this.step === STEPS.length - 1;
    if (this.step === 0) {
      buttons.createEl('button', { text: t('tour.skip') }).addEventListener('click', () => this.close());
    } else {
      buttons.createEl('button', { text: t('tour.back') }).addEventListener('click', () => this.go(-1));
    }
    const forward = buttons.createEl('button', { cls: 'mod-cta', text: last ? t('tour.finish') : t('tour.next') });
    forward.addEventListener('click', () => {
      if (!last) {
        this.go(1);
        return;
      }
      this.openPanel = true;
      this.close();
    });
    forward.focus();
  }
}
