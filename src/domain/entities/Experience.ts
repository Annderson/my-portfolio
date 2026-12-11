export interface ExperienceHighlights {
  description: string;
  impact: string;
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: ExperienceHighlights[];
}
