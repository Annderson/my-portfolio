
import type { NavItem } from "@/domain/entities/Nav";

export interface NavRepository {
  get(): NavItem[];
}

export class GetNavItems {
  constructor(private readonly repository: NavRepository) {}

  execute(): NavItem[] {
    return this.repository.get();
  }
}