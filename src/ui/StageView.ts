import { ItemView, type WorkspaceLeaf } from 'obsidian';
import { t } from '../i18n';
import { StagePanel, type PanelHost } from './StagePanel';

export const STAGE_VIEW_TYPE = 'atlas-portrait-stage';

/** The stage panel in Obsidian's sidebar, for when no Atlas map is open or the GM prefers it there. */
export class StageView extends ItemView {
  private readonly panel: StagePanel;

  constructor(leaf: WorkspaceLeaf, private readonly host: PanelHost) {
    super(leaf);
    this.panel = new StagePanel(this.app, host);
  }

  getViewType(): string {
    return STAGE_VIEW_TYPE;
  }

  getDisplayText(): string {
    return t('view.title');
  }

  getIcon(): string {
    return 'drama';
  }

  async onOpen(): Promise<void> {
    this.addAction('help-circle', t('tour.help'), () => this.host.showTutorial()).addClass('aps-help');
    this.contentEl.addClass('aps-scroll');
    this.panel.mount(this.contentEl.createDiv());
  }

  async onClose(): Promise<void> {
    this.panel.destroy();
  }
}
