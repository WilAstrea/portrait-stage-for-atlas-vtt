import { getLanguage } from 'obsidian';
import { en, type Key } from './i18n/en';
import { es } from './i18n/es';

export type { Key } from './i18n/en';

/** Spanish when Obsidian's interface is in Spanish; English otherwise. */
const strings: Record<Key, string> = getLanguage().startsWith('es') ? es : en;

export function t(key: Key, vars?: Record<string, string | number>): string {
  let text: string = strings[key];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replace(`{${name}}`, String(value));
  return text;
}
