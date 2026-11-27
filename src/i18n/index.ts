import { en, type MessageKey } from './en';
import { zh } from './zh';
import { LANGUAGE_STORAGE_KEY } from '@utils/constants';

/** Languages shipped with the app; English is the source and the default. */
export const LANGUAGES = ['en', 'zh'] as const;

export type Language = (typeof LANGUAGES)[number];

export type { MessageKey };

const messages: Record<Language, Record<MessageKey, string>> = { en, zh };

const isLanguage = (value: unknown): value is Language =>
  typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);

/** Read the saved choice; English is the default when nothing valid is stored. */
const readStoredLanguage = (): Language => {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage can be unavailable in private or hardened contexts; keep English.
  }
  return 'en';
};

let currentLanguage: Language = readStoredLanguage();
const listeners = new Set<() => void>();

/** Translate a key in the current language, replacing `{name}` placeholders. */
export function translate(key: MessageKey, values?: Record<string, string | number>): string {
  const template = messages[currentLanguage][key] ?? messages.en[key];
  if (!values) return template;

  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  );
}

function applyDocumentLanguage(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
  document.title = translate('app.title');
}

export const getLanguage = (): Language => currentLanguage;

export const setLanguage = (language: Language): void => {
  if (!isLanguage(language) || language === currentLanguage) return;

  currentLanguage = language;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The UI still switches for this session when persistence is unavailable.
  }
  applyDocumentLanguage();
  for (const listener of listeners) listener();
};

/** Subscribe to language changes; used by the React provider and external stores. */
export const subscribeLanguage = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return (): void => {
    listeners.delete(listener);
  };
};

applyDocumentLanguage();
