import type { ExperienceItem } from './Experience';
import type { NavId } from './Nav';
import type { EducationInformation, ResumeLabels, Stack } from './Profile';

export interface Home {
  role: string;
  presentation: {
    welcome: string;
    introduction: string;
  };
  stack: Stack;
  softSkills: {
    eyebrow: string;
    title: string;
    description: string;
    aboutLabel: string;
    items: { title: string; description: string }[];
  };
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

export interface ContactPage {
  title: string;
  subtitle: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface Translations {
  common: Common;
  home: Home;
  about: About;
  experiences: Experiences;
  contact: ContactPage;
  resume: ResumeLabels;
  education: EducationInformation;
  nav: Record<NavId, string>;
}
