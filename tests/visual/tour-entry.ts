import { TutorialModal } from '../../src/ui/TutorialModal';
(window as any).openTour = (seen = '') => new TutorialModal({} as never, seen, (panel: boolean) => { (window as any).done = panel; }).open();
