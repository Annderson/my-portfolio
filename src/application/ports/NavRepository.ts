import type { NavItem } from '@/domain/entities/Nav';

export interface NavRepository {
  get(): NavItem[];
}
