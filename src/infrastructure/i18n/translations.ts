import type { Language } from '@/application/useCases/GetProfile';
import type { Translations } from '@/domain/entities/Translations';

import {
  localeAbout,
  localeCommon,
  localeContact,
  localeExperiences,
  localeEducation,
  localeHome,
  localeNav,
  localeResume,
} from '@/locales';

export const translations: Record<Language, Translations> = {
  pt: {
    common: localeCommon.pt,
    home: localeHome.pt,
    about: localeAbout.pt,
    experiences: localeExperiences.pt,
    contact: localeContact.pt,
    resume: localeResume.pt,
    education: localeEducation.pt,
    nav: localeNav.pt,
  },
  en: {
    common: localeCommon.en,
    home: localeHome.en,
    about: localeAbout.en,
    experiences: localeExperiences.en,
    contact: localeContact.en,
    resume: localeResume.en,
    education: localeEducation.en,
    nav: localeNav.en,
  },
};
