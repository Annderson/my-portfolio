import { LanguageEnum, type Language } from "@/application/useCases/GetProfile";
import { createContext } from "react";

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  switchLabel: string;
}

export const STORAGE_KEY = 'portfolio:language';

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageMap: Record<LanguageEnum, string> = {
  [LanguageEnum.pt]: 'PT',
  [LanguageEnum.en]: 'EN',
}