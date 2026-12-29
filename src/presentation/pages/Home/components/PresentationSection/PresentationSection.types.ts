import type { Profile } from '@/domain/entities/Profile';

export interface PresentationSectionProps {
  profile: Profile;
  welcomeMessage: string;
  introduction: string;
}
