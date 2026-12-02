// Obsidian's DOM helpers, for the browser pages that stand in for Obsidian.
const SVG = 'http://www.w3.org/2000/svg';
function fill(e: Element, o: any = {}): void {
  if (typeof o === 'string') o = { cls: o };
  if (o.cls) e.setAttribute('class', Array.isArray(o.cls) ? o.cls.join(' ') : o.cls);
  if (o.text !== undefined) e.textContent = String(o.text);
  for (const [k, v] of Object.entries(o.attr ?? {})) if (v !== undefined && v !== null) e.setAttribute(k, String(v));
}
function createEl(tag: string, o?: any, parent?: Node): HTMLElement {
  const e = document.createElement(tag);
  fill(e, o);
  if (parent) o?.prepend ? (parent as Element).prepend(e) : parent.appendChild(e);
  return e;
}
function createSvg(tag: string, o?: any, parent?: Node): SVGElement {
  const e = document.createElementNS(SVG, tag) as SVGElement;
  fill(e, o);
  if (parent) parent.appendChild(e);
  return e;
}
const g = window as any;
g.createEl ??= (tag: string, o?: any) => createEl(tag, o);
g.createDiv ??= (o?: any) => createEl('div', o);
g.createSpan ??= (o?: any) => createEl('span', o);
g.createSvg ??= (tag: string, o?: any) => createSvg(tag, o);
const P = Node.prototype as any;
P.createEl ??= function (tag: string, o?: any) { return createEl(tag, o, this); };
P.createDiv ??= function (o?: any) { return createEl('div', o, this); };
P.createSpan ??= function (o?: any) { return createEl('span', o, this); };
P.createSvg ??= function (tag: string, o?: any) { return createSvg(tag, o, this); };
const E = Element.prototype as any;
E.addClass ??= function (...c: string[]) { this.classList.add(...c); };
E.removeClass ??= function (...c: string[]) { this.classList.remove(...c); };
E.toggleClass ??= function (c: string, on: boolean) { this.classList.toggle(c, on); };
E.empty ??= function () { this.replaceChildren(); };
E.setText ??= function (t: string) { this.textContent = t; };
E.setAttr ??= function (k: string, v: string) { this.setAttribute(k, v); };
E.instanceOf ??= function (type: { name: string }) { return this.constructor?.name === type.name || this instanceof (this.ownerDocument.defaultView as any)[type.name]; };
