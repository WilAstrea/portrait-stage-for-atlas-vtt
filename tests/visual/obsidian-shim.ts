export class Notice { constructor(message: string) { (window as any).notices = [...((window as any).notices ?? []), message]; } }
export function setIcon(el: HTMLElement, icon: string): void { el.textContent = icon === 'eye' ? '👁' : '🚫'; el.dataset.icon = icon; }
export const normalizePath = (p: string): string => p;
export class TFile {}
export function getLanguage(): string { return 'es'; }
