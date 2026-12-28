import { MIN_PLACES, type Portrait, type StageLook, type StageState } from './types';

/** Where a portrait stands on the stage. */
export interface Placement {
  /** Horizontal centre, percent of the stage's width, its manual offset included. */
  readonly centerPct: number;
  /** Stacking order: place 1 in front of place 2, and so on; the spotlight in front of all when the look says so. */
  readonly z: number;
  /** The side it enters from and leaves to. */
  readonly side: 'left' | 'right';
}

const SPOTLIGHT_Z = 40;
/** The two innermost places keep at least this between them, percent of the width. */
const MIDDLE_GAP = 11;
/** How much smaller everyone stands for each pair of places over the first six. */
const CROWD_STEP = 0.07;

type Crowd = Pick<StageState, 'portraits' | 'places'>;

/** The distance between neighbours: the look's, or less when that many would meet in the middle. */
export function spacingOf({ portraits, places }: Crowd, look: StageLook): number {
  if (look.layout === 'spread') return (100 - 2 * look.edgePct) / (portraits.length + 1);
  const steps = places / 2 - 1;
  return places <= MIN_PLACES ? look.spacingPct : Math.min(look.spacingPct, (50 - look.edgePct - MIDDLE_GAP / 2) / steps);
}

/** The height of a portrait at 100 %, percent of the stage's: the look's, less on a crowded stage. */
export function heightOf({ places }: Crowd, look: StageLook): number {
  return Math.round(look.heightPct * (1 - (CROWD_STEP * (places - MIN_PLACES)) / 2) * 10) / 10;
}

/** The place of every portrait, by id. */
export function placePortraits(state: Crowd, look: StageLook): Map<string, Placement> {
  const { portraits, places } = state;
  const spacing = spacingOf(state, look);
  const placements = new Map<string, Placement>();
  const ordered = [...portraits].sort((a, b) => a.slot - b.slot);
  ordered.forEach((portrait, index) => {
    const { slot } = portrait;
    const home =
      look.layout === 'spread'
        ? look.edgePct + spacing * (index + 1)
        : slot < places / 2
          ? look.edgePct + slot * spacing
          : 100 - look.edgePct - (places - 1 - slot) * spacing;
    // Place 1 stands in front of place 2, 2 in front of 3, and so on.
    const z = places - slot;
    placements.set(portrait.id, {
      centerPct: home + portrait.offsetPct,
      z: portrait.spotlight && look.spotlightFront ? SPOTLIGHT_Z + z : z,
      side: home < 50 ? 'left' : 'right',
    });
  });
  return placements;
}

/** Whether anyone has the spotlight, which dims everyone else. */
export const anySpotlight = (portraits: readonly Portrait[]): boolean => portraits.some((p) => p.spotlight);
