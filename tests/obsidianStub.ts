export class TFile {
  constructor(public path: string, public stat = { size: 0 }) {}
  get basename(): string { return this.path.split('/').pop()!.replace(/\.[^.]+$/, ''); }
  get extension(): string { return this.path.split('.').pop()!; }
  get parent(): { path: string } { return { path: this.path.split('/').slice(0, -1).join('/') }; }
}
export const normalizePath = (p: string): string => p;
export function getLanguage(): string { return 'en'; }
/** Enough YAML for a statblock block: one `key: value` a line. */
export const parseYaml = (text: string): unknown =>
  Object.fromEntries(text.trim().split('\n').map((line) => /^(\w+):\s*(.*)$/.exec(line)?.slice(1) ?? []).map(([key, value]) => [key, value !== '' && !Number.isNaN(Number(value)) ? Number(value) : value]));
