import type { Profile } from '@/domain/entities/Profile';

export type Language = 'pt' | 'en';

export enum LanguageEnum {
  pt = 'pt',
  en = 'en'
}

export interface ProfileRepository {
  get(language: Language): Profile;
}

export class GetProfile {
  constructor(private readonly repository: ProfileRepository) {}

  execute(language: Language): Profile {
    return this.repository.get(language);
  }
}