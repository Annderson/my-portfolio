import type { NavRepository } from '@/application/ports/NavRepository';
import type { Language } from './GetProfile';

export class GetNavItems {
  constructor(private readonly repository: NavRepository) {}

  execute(language: Language) {
    return this.repository.get(language);
  }
}
