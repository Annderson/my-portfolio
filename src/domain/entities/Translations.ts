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

export interface Common {
  switchLabel: string;
}

export interface Translations {
  common: Common;
  home: Home;
  about: About;
  nav: Record<NavId, string>;
}
