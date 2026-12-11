import type { Language } from '@/application/useCases/GetProfile';
import type { ExperiencesRepository } from '@/application/useCases/GetExperiences';
import { translations } from '../i18n/translations';

export class StaticExperiencesRepository implements ExperiencesRepository {
  get(language: Language) {
    return translations[language].experiences;
  }
}
