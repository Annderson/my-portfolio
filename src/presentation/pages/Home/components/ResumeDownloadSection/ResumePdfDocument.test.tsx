import { isValidElement, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { translations } from '@/infrastructure/i18n/translations';
import { ResumePdfDocument } from './ResumePdfDocument';
import type { ResumePdfDocumentProps } from './ResumeDownloadSection.types';

const resumeData: ResumePdfDocumentProps = {
  language: 'pt',
  layout: 'ats',
  profile: {
    name: 'Anderson Lima',
    role: 'Desenvolvedor Full Stack',
    contacts: [],
    stack: { whatWork: '', mayStack: '', technologiesAndTools: '' },
    resume: translations.pt.resume,
    education: translations.pt.education,
  },
  experiences: {
    ...translations.pt.experiences,
    items: [{
      id: 'test-role',
      role: 'Developer',
      company: 'Example Co',
      period: '2022–2024',
      location: 'Remote',
      highlights: [{
        description: 'Built a product feature.',
        impact: 'Reduced the time users spent on a common task.',
        technologies: ['React'],
      }],
    }],
  },
  contact: {
    title: '',
    subtitle: '',
    channels: [],
  },
  technologies: [
    { name: 'React', level: 'high' },
    { name: 'TypeScript', level: 'high' },
    { name: 'AWS', level: 'low' },
  ],
};

function getDocumentText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getDocumentText).join(' ');
  if (isValidElement<{ children?: ReactNode }>(node)) return getDocumentText(node.props.children);
  return '';
}

describe('ResumePdfDocument', () => {
  it.each(['modern', 'classic', 'ats', 'combined'] as const)(
    'includes the TechStack technologies in the %s layout',
    (layout) => {
      const document = ResumePdfDocument({ ...resumeData, layout });
      const text = getDocumentText(document.props.children);

      expect(text).toContain('React');
      expect(text).toContain('TypeScript');
      expect(text).toContain('AWS');
      expect(text).toContain('Impacto:');
      expect(text).toContain('Reduced the time users spent on a common task.');
    },
  );
});
