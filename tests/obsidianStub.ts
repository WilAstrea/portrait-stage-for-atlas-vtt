export class TFile {
  constructor(public path: string, public stat = { size: 0 }) {}
  get basename(): string { return this.path.split('/').pop()!.replace(/\.[^.]+$/, ''); }
  get extension(): string { return this.path.split('.').pop()!; }
}
export const normalizePath = (p: string): string => p;
export function getLanguage(): string { return 'en'; }
