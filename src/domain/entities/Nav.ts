export const routesName = {
  home: '/',
  about: '/about',
  contact: 'contact',
  experiences: 'experiences'
} as const

export type NavId = 'home' | 'contact' | 'about' | 'experiences';

export interface NavItem {
  id: NavId;
  path: string;
  label: string;
}
