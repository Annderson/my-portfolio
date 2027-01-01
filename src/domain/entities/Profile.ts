export interface Contact {
  id: string;
  label: string;
  url: string;
}

export interface Stack {
  whatWork: string;
  mayStack: string;
  technologiesAndTools: string;
  categories: {
    frontend: string;
    backend: string;
    languages: string;
    testing: string;
    infrastructure: string;
    stateManagement: string;
    tools: string;
  };
  experienceLevels: {
    high: string;
    medium: string;
    low: string;
  };
}

export interface ProfilePresentation {
  welcome: string;
  introduction: string;
}

export interface SoftSkill {
  title: string;
  description: string;
}

export interface ProfileSoftSkills {
  eyebrow: string;
  title: string;
  description: string;
  aboutLabel: string;
  items: SoftSkill[];
}

export interface ProfileLanguages {
  title: string;
  levelLabels: {
    native: string;
    fluent: string;
    advanced: string;
    intermediate: string;
    basic: string;
  };
  items: {
    code: 'pt' | 'en';
    name: string;
    level: keyof ProfileLanguages['levelLabels'];
  }[];
}

export interface EducationInformation {
  title: string;
  university: string;
  faculty: string;
  degree: string;
  completion: string;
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

export interface Profile {
  name: string;
  role: string;
  presentation: ProfilePresentation;
  softSkills: ProfileSoftSkills;
  languages: ProfileLanguages;
  contacts: Contact[];
  stack: Stack;
  resume: ResumeLabels;
  education: EducationInformation;
}
