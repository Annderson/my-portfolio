import type { Translations } from '@/domain/entities/Translations';
import type { Language } from './GetProfile';

export interface AboutRepository {
  get(language: Language): Translations['about'];
}

export class GetAbout {
  constructor(private readonly repository: AboutRepository) {}

  execute(language: Language) {
    return this.repository.get(language);
  }
}