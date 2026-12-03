export class TFile {
  constructor(public path: string, public stat = { size: 0 }) {}
  get basename(): string { return this.path.split('/').pop()!.replace(/\.[^.]+$/, ''); }
  get extension(): string { return this.path.split('.').pop()!; }
  get parent(): { path: string } { return { path: this.path.split('/').slice(0, -1).join('/') }; }
}
export const normalizePath = (p: string): string => p;
export function getLanguage(): string { return 'en'; }
