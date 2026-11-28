import type { Profile } from "@/domain/entities/Profile";

export interface PresentationSectionProps {
  profile: Profile;
  onContactClick: (url: string) => void;
}