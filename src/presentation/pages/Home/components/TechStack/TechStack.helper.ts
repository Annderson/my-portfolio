import type { SkillLevel } from '../../Home.types';

export const fontSizeByLevel: Record<SkillLevel, string> = {
  high: '28px',
  medium: '24px',
  low: '20px',
};

export const levelLabel: Record<SkillLevel, string> = {
  high: 'Advanced',
  medium: 'Intermediate',
  low: 'Basic',
};
