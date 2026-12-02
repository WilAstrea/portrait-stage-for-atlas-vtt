import { createElement, icons } from 'lucide';
const P = HTMLElement.prototype as any;
P.createEl = function (tag: string, o: any = {}) { const e = document.createElement(tag); if (o.cls) e.className = o.cls; if (o.text !== undefined) e.textContent = o.text; for (const [k, v] of Object.entries(o.attr ?? {})) e.setAttribute(k, String(v)); this.appendChild(e); return e; };
P.createDiv = function (o: any = {}) { return this.createEl('div', o); };
P.createSpan = function (o: any = {}) { return this.createEl('span', o); };
P.empty = function () { this.innerHTML = ''; };
P.setText = function (t: string) { this.textContent = t; };
P.addClass = function (c: string) { this.classList.add(c); };
P.removeClass = function (c: string) { this.classList.remove(c); };
P.setAttr = function (k: string, v: string) { this.setAttribute(k, v); };
P.toggleClass = function (c: string, on: boolean) { this.classList.toggle(c, on); };
const pascal = (n: string) => n.split('-').map((w) => w[0]!.toUpperCase() + w.slice(1)).join('');
export function setIcon(el: HTMLElement, name: string): void { el.innerHTML = ''; const def = (icons as any)[pascal(name)]; if (def) { const svg = createElement(def); svg.setAttribute('width', '16'); svg.setAttribute('height', '16'); el.appendChild(svg); } else el.textContent = '?' + name; }
export class TFile { constructor(public path: string) {} get basename() { return this.path.split('/').pop()!.replace(/\.[^.]+$/, ''); } get extension() { return this.path.split('.').pop()!; } }
export const normalizePath = (p: string) => p;
export class Notice { constructor(m: string) { console.log('NOTICE', m); } }
export class ItemView { contentEl = document.createElement('div'); app: any; constructor(public leaf: any) { this.app = leaf.app; } registerDomEvent(el: HTMLElement, type: string, cb: any) { el.addEventListener(type, cb); } }
export class Modal { constructor(public app: any) {} open() {} close() {} }
export class FuzzySuggestModal extends Modal { setPlaceholder() {} }
export class SuggestModal extends Modal {}
export class Setting {}
export class Menu { items: any[] = []; addItem(cb: any) { const it: any = { setTitle: () => it, setIcon: () => it, setChecked: () => it, setDisabled: () => it, setSection: () => it, setWarning: () => it, onClick: (f: any) => { it.f = f; return it; } }; cb(it); this.items.push(it); return this; } addSeparator() { return this; } showAtMouseEvent() { (window as any).lastMenu = this; } }
export function getLanguage(): string { return 'es'; }
