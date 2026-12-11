import type { ExperienceItem } from "./Experience";
import type { NavId } from "./Nav";
import type { Stack } from "./Profile";

export interface Home {
  role: string;
  stack: Stack;
}

export interface About {
  title: string;
  bio: string[];
}

export interface Experiences {
  title: string;
  subtitle: string;
  impactLabel: string;
  items: ExperienceItem[];
}

export interface Common {
  switchLabel: string;
}

export interface Translations {
  common: Common;
  home: Home;
  about: About;
  experiences: Experiences;
  nav: Record<NavId, string>;
}
