import type { Language } from '@/application/useCases/GetProfile';
import type { Translations } from '@/domain/entities/Translations';

import {
  localeAbout,
  localeCommon,
  localeContact,
  localeExperiences,
  localeHome,
  localeNav,
} from '@/locales';

export const translations: Record<Language, Translations> = {
  pt: {
    common: localeCommon.pt,
    home: localeHome.pt,
    about: localeAbout.pt,
    experiences: localeExperiences.pt,
    contact: localeContact.pt,
    nav: localeNav.pt,
  },
  en: {
    common: localeCommon.en,
    home: localeHome.en,
    about: localeAbout.en,
    experiences: localeExperiences.en,
    contact: localeContact.en,
    nav: localeNav.en,
  },
};
