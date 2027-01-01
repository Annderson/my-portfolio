import type { ExperienceItem } from './Experience';
import type { NavId } from './Nav';
import type {
  EducationInformation,
  ProfilePresentation,
  ProfileLanguages,
  ProfileSoftSkills,
  ResumeLabels,
  Stack,
} from './Profile';

export interface ProfileTranslation {
  role: string;
  presentation: ProfilePresentation;
  stack: Stack;
  softSkills: ProfileSoftSkills;
  languages: ProfileLanguages;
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
  profile: ProfileTranslation;
  about: About;
  experiences: Experiences;
  contact: ContactPage;
  resume: ResumeLabels;
  education: EducationInformation;
  nav: Record<NavId, string>;
}
