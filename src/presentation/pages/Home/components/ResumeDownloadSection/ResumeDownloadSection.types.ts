import type { ContactInformation } from '@/domain/entities/Contact';
import type { Profile } from '@/domain/entities/Profile';
import type { EducationInformation } from '@/domain/entities/Translations';
import type { Experiences, ResumeLabels } from '@/domain/entities/Translations';

export type ResumeLayout = 'modern' | 'classic' | 'ats' | 'combined';

export interface ResumeTechnology {
  name: string;
  level: 'high' | 'medium' | 'low';
}

export interface ResumeDownloadSectionProps {
  language: 'pt' | 'en';
  profile: Profile;
  experiences: Experiences;
  contact: ContactInformation;
  labels: ResumeLabels;
  technologies: ResumeTechnology[];
  education: EducationInformation;
}

export interface ResumePdfDocumentProps extends ResumeDownloadSectionProps {
  layout: ResumeLayout;
}
