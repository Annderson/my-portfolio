import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { LanguageEnum, type Language } from '@/application/useCases/GetProfile';
import {
  LanguageContext,
  LanguageMap,
  STORAGE_KEY,
  type LanguageContextValue,
} from './LanguageContext.types';

function getInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === LanguageEnum.pt || stored === LanguageEnum.en) return stored;
  return navigator.language.toLowerCase().startsWith(LanguageEnum.pt)
    ? LanguageEnum.pt
    : LanguageEnum.en;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => setLanguageState(lang),
    []
  );
  const toggleLanguage = useCallback(
    () =>
      setLanguageState((prev) =>
        prev === LanguageEnum.pt ? LanguageEnum.en : LanguageEnum.pt
      ),
    []
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      switchLabel:
        language === LanguageEnum.pt
          ? LanguageMap[LanguageEnum.en]
          : LanguageMap[LanguageEnum.pt],
    }),
    [language, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
