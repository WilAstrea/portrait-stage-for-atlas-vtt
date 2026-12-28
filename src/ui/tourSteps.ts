import { t, type Key } from '../i18n';
import type { CoachStep } from './CoachTour';

/** The version of the tour: whoever saw an older one is shown this one once. */
export const TOUR_VERSION = '0.10.0';

const PANEL = '.aps-panel';

const step = (n: number, selector?: string, extra: Partial<CoachStep> = {}): CoachStep => ({
  title: t(`tour.${n}.title` as Key),
  body: t(`tour.${n}.body` as Key),
  ...(selector !== undefined && { selector }),
  ...extra,
});

/**
 * The tour of the stage, in the order the eye meets it: the masks button on Atlas's toolbar, then the
 * panel it opens, top to bottom, and last the "?" that brings the tour back. `openPanel` opens the panel
 * (in Atlas when a map is open, else in the sidebar) before the steps that point into it.
 */
export function tourSteps(openPanel: () => Promise<void>, panelOpen: () => boolean): CoachStep[] {
  const ensurePanel = async (): Promise<void> => {
    if (!panelOpen()) await openPanel();
  };
  return [
    step(1, '.aps-toolbar-item'),
    step(2, `${PANEL} .aps-toolbar`, { before: ensurePanel }),
    step(3, `${PANEL} .aps-preview-wrap, ${PANEL} .aps-empty`, { before: ensurePanel }),
    step(4, `${PANEL} .aps-slots`, { before: ensurePanel, keys: [t('tour.key.shiftClick')] }),
    step(5, `${PANEL} .aps-slot .aps-actions`, { before: ensurePanel }),
    step(6, `${PANEL} .aps-slot`, { before: ensurePanel }),
    step(7, `${PANEL} .aps-icon-row`, { before: ensurePanel }),
    step(8, `${PANEL} .aps-effects`, { before: ensurePanel }),
    step(9, `${PANEL} .aps-combat`, { before: ensurePanel, keys: ['Enter', t('tour.key.shiftEnter')] }),
    step(10, '.aps-help', { before: ensurePanel }),
  ];
}
