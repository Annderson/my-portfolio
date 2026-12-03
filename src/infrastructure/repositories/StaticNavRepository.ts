import type { NavRepository } from "@/application/useCases/GetNav";
import type { NavItem } from "@/domain/entities/Nav";

export class StaticNavRepository implements NavRepository {
  get(): NavItem[] {
    return [
      { id: 'home', path: '/' },
      { id: 'experiences', path: '/experiences' },
      { id: 'about', path: '/about' },
      { id: 'contact', path: '/contact' },
    ];
  }
}