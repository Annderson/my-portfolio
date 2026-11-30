import type { SkillLevel, StackItem } from "./TechStack.types"

export const stacks: StackItem[] = [
  { name: 'React', level: 'high' },
  { name: 'TypeScript', level: 'high' },
  { name: 'JavaScript', level: 'high' },
  { name: 'React Native', level: 'high' },
  { name: 'HTML5', level: 'high' },
  { name: 'CSS3', level: 'high' },
  { name: 'Jest', level: 'high' },
  { name: 'Testing Library', level: 'high' },
  { name: 'Vite', level: 'high' },
  { name: 'Git', level: 'high' },
  { name: 'GitHub', level: 'high' },
  { name: 'React Query', level: 'high' },
  { name: 'REST API', level: 'high' },
  { name: 'Angular', level: 'medium' },
  { name: 'Node.js', level: 'medium' },
  { name: 'Vitest', level: 'medium' },
  { name: 'Next.js', level: 'medium' },
  { name: 'Redux', level: 'medium' },
  { name: 'Azure', level: 'medium' },
  { name: 'Java', level: 'low' },
  { name: 'Python', level: 'low' },
  { name: 'C#', level: 'low' },
  { name: 'AWS', level: 'low' },
  { name: 'Docker', level: 'low' },
]

export const fontSizeByLevel: Record<SkillLevel, string> = {
  high: '28px',
  medium: '24px',
  low: '20px',
}

export const levelLabel: Record<SkillLevel, string> = {
  high: 'Advanced',
  medium: 'Intermediate',
  low: 'Basic',
}