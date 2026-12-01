const P = HTMLElement.prototype as any;
P.createEl = function (tag: string, o: any = {}) { const e = document.createElement(tag); if (o.cls) e.className = o.cls; if (o.text) e.textContent = o.text; for (const [k, v] of Object.entries(o.attr ?? {})) e.setAttribute(k, String(v)); this.appendChild(e); return e; };
P.createDiv = function (o: any = {}) { return this.createEl('div', o); };
P.createSpan = function (o: any = {}) { return this.createEl('span', o); };
P.empty = function () { this.innerHTML = ''; };
P.setText = function (t: string) { this.textContent = t; };
P.addClass = function (c: string) { this.classList.add(c); };
P.toggleClass = function (c: string, on: boolean) { this.classList.toggle(c, on); };
export function setIcon(el: HTMLElement, name: string): void { el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/></svg>`; el.dataset.icon = name; }
export class Modal {
  modalEl: HTMLElement; titleEl: HTMLElement; contentEl: HTMLElement; containerEl: HTMLElement; scope = { register: () => undefined };
  constructor(public app: unknown) {
    this.containerEl = document.createElement('div'); this.containerEl.className = 'modal-container';
    this.modalEl = (this.containerEl as any).createDiv({ cls: 'modal' });
    this.titleEl = (this.modalEl as any).createDiv({ cls: 'modal-title' });
    this.contentEl = (this.modalEl as any).createDiv({ cls: 'modal-content' });
  }
  open(): void { document.body.appendChild(this.containerEl); (this as any).onOpen(); }
  close(): void { this.containerEl.remove(); (this as any).onClose(); }
}
export function getLanguage(): string { return 'es'; }
