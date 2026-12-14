import type { ContactInformation } from '@/domain/entities/Contact';
import type { Language } from './GetProfile';

export interface ContactRepository {
  get(language: Language): ContactInformation;
}

export class GetContact {
  constructor(private readonly repository: ContactRepository) {}

  execute(language: Language): ContactInformation {
    return this.repository.get(language);
  }
}
