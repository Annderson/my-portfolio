import type {
  ExperienceHighlights,
  ExperienceItem,
} from '@/domain/entities/Experience';

export interface TimelineProps {
  items: ExperienceItem[];
  impactLabel: string;
}

export interface TimelineItemProps {
  experience: ExperienceItem;
  impactLabel: string;
  index: number;
  getHighlightDelay: (itemIndex: number, highlightIndex: number) => number;
}

export interface HighlightItemProps {
  highlight: ExperienceHighlights;
  impactLabel: string;
  isRevealed: boolean;
  delay: number;
}
