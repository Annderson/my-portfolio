import type { Language } from '@/application/useCases/GetProfile';
import type { AboutRepository } from '@/application/useCases/GetAbout';
import { translations } from '../i18n/translations';

export class StaticAboutRepository implements AboutRepository {
  get(language: Language) {
    return translations[language].about;
  }
}