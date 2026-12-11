import type { ExperienceItem } from '@/domain/entities/Experience';

export interface TimelineProps {
  items: ExperienceItem[];
  impactLabel: string;
}
