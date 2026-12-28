/** One shake, dying away. */
const SHAKE_MS = 520;
/** The length of the loop a held shake repeats: long enough for its pattern not to show. */
const LOOP_MS = 1600;
/** How long a shake takes to die away once let go. */
const SETTLE_MS = 350;
const STEP_MS = 50;

/** Shakes an element: once, or for as long as it is held. */
export class ScreenShake {
  private held: Animation | null = null;

  /** `size` is the window's shorter side, which the shake is measured by. */
  constructor(private readonly target: HTMLElement, private readonly size: () => number) {}

  play(hold?: 'start' | 'end'): void {
    if (hold === 'start') {
      if (this.held) return;
      const steps = LOOP_MS / STEP_MS;
      const frames = this.frames(steps, () => 0.8);
      // The loop ends where it begins.
      frames[steps] = { ...frames[0] };
      this.held = this.target.animate(frames, { duration: LOOP_MS, iterations: Infinity, easing: 'linear', composite: 'add' });
      return;
    }
    if (hold === 'end') {
      if (!this.held) return;
      this.stop();
      this.once(SETTLE_MS);
      return;
    }
    this.once(SHAKE_MS);
  }

  stop(): void {
    this.held?.cancel();
    this.held = null;
  }

  private once(duration: number): void {
    const steps = Math.round(duration / STEP_MS);
    this.target.animate(this.frames(steps, (i) => 1 - i / steps), { duration, easing: 'linear', composite: 'add' });
  }

  private frames(steps: number, strength: (step: number) => number): Keyframe[] {
    const reach = Math.max(4, this.size() * 0.012);
    const off = (): number => (Math.random() * 2 - 1) * reach;
    return Array.from({ length: steps + 1 }, (_, i) => ({ transform: `translate(${(off() * strength(i)).toFixed(1)}px, ${(off() * strength(i) * 0.6).toFixed(1)}px)` }));
  }
}
