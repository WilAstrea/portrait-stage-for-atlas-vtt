import { TutorialModal } from '../../src/ui/TutorialModal';
(window as any).openTour = () => new TutorialModal({} as never, (panel) => { (window as any).done = panel; }).open();
