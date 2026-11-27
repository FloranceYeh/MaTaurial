import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type JSX,
  type ReactNode,
} from 'react';
import { getLanguage, setLanguage, subscribeLanguage, translate } from '@i18n';
import type { Language, MessageKey } from '@i18n';

type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Flip between the two shipped languages. */
  toggleLanguage: () => void;
  t: (key: MessageKey, values?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
};

/**
 * Language boundary.
 *
 * The store lives outside React so plain modules (services, notifications)
 * can translate too; this provider only re-renders the tree when it changes.
 */
export const I18nProvider = ({ children }: I18nProviderProps): JSX.Element => {
  const language = useSyncExternalStore(subscribeLanguage, getLanguage, getLanguage);

  const toggleLanguage = useCallback((): void => {
    setLanguage(getLanguage() === 'en' ? 'zh' : 'en');
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ language, setLanguage, toggleLanguage, t: translate }),
    [language, toggleLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

/** Read the current language and translator. Must be used inside `I18nProvider`. */
export const useI18n = (): I18nContextValue => {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return value;
};
