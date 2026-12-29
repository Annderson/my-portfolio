import type { NavItem } from '@/domain/entities/Nav';
import type { Language } from '@/application/useCases/GetProfile';

export interface NavRepository {
  get(language: Language): NavItem[];
}
