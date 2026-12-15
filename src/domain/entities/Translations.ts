import type { ExperienceItem } from './Experience';
import type { NavId } from './Nav';
import type { Stack } from './Profile';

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

export interface ContactPage {
  title: string;
  subtitle: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
}

export interface ResumeLabels {
  title: string;
  description: string;
  downloadLabel: string;
  preparingLabel: string;
  errorLabel: string;
  experienceSection: string;
  contactSection: string;
  technologiesLabel: string;
  layoutLegend: string;
  modernLayout: string;
  modernLayoutDescription: string;
  classicLayout: string;
  classicLayoutDescription: string;
  atsLayout: string;
  atsLayoutDescription: string;
  combinedLayout: string;
  combinedLayoutDescription: string;
  technologySection: string;
  advancedLevel: string;
  intermediateLevel: string;
  basicLevel: string;
}

export interface EducationInformation {
  title: string;
  university: string;
  faculty: string;
  degree: string;
  completion: string;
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
