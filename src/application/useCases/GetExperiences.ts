import type { Translations } from '@/domain/entities/Translations';
import type { Language } from './GetProfile';

export interface ExperiencesRepository {
  get(language: Language): Translations['experiences'];
}

export class GetExperiences {
  constructor(private readonly repository: ExperiencesRepository) {}

  execute(language: Language) {
    return this.repository.get(language);
  }
}
