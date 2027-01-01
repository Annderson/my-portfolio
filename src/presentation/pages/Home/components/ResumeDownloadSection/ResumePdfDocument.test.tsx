import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { View } from '@react-pdf/renderer';

import { translations } from '@/infrastructure/i18n/translations';
import { ResumePdfDocument } from './ResumePdfDocument';
import type { ResumePdfDocumentProps } from './ResumeDownloadSection.types';

interface DocumentElementProps {
  children?: ReactNode;
  minPresenceAhead?: number;
  wrap?: boolean;
}

const resumeData: ResumePdfDocumentProps = {
  language: 'pt',
  layout: 'ats',
  profile: {
    name: 'Anderson Lima',
    role: 'Desenvolvedor Full Stack',
    presentation: translations.pt.profile.presentation,
    softSkills: translations.pt.profile.softSkills,
    languages: translations.pt.profile.languages,
    contacts: [],
    stack: {
      whatWork: '', mayStack: '', technologiesAndTools: '',
      categories: {
        frontend: '', backend: '', languages: '', testing: '', infrastructure: '',
        stateManagement: '', tools: '',
      },
      experienceLevels: { high: '', medium: '', low: '' },
    },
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

function findElement(
  node: ReactNode,
  predicate: (element: ReactElement<DocumentElementProps>) => boolean,
): ReactElement<DocumentElementProps> | undefined {
  if (Array.isArray(node)) {
    for (const child of node) {
      const match = findElement(child, predicate);
      if (match) return match;
    }
    return undefined;
  }

  if (!isValidElement<DocumentElementProps>(node)) return undefined;
  if (predicate(node)) return node;
  return findElement(node.props.children, predicate);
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

  it('shows only English in a Portuguese résumé and both languages in an English résumé', () => {
    const portugueseDocument = ResumePdfDocument({ ...resumeData, language: 'pt' });
    const portugueseText = getDocumentText(portugueseDocument.props.children);
    expect(portugueseText).toMatch(/Inglês\s*·\s*Intermediário/);
    expect(portugueseText).not.toContain('Português');

    const englishDocument = ResumePdfDocument({
      ...resumeData,
      language: 'en',
      profile: {
        ...resumeData.profile,
        languages: translations.en.profile.languages,
      },
    });
    const englishText = getDocumentText(englishDocument.props.children);
    expect(englishText).toMatch(/Portuguese\s*·\s*Native/);
    expect(englishText).toMatch(/English\s*·\s*Intermediate/);
  });

  it('sets pagination constraints for the combined experience and education sections', () => {
    const document = ResumePdfDocument({ ...resumeData, layout: 'combined' });
    const experienceHeader = findElement(
      document.props.children,
      (element) =>
        element.type === View &&
        element.props.wrap === false &&
        getDocumentText(element.props.children).includes('Example Co'),
    );
    const experienceHighlight = findElement(
      document.props.children,
      (element) =>
        element.type === View &&
        element.props.wrap === true &&
        getDocumentText(element.props.children).includes(
          'Built a product feature.',
        ),
    );
    const educationSection = findElement(
      document.props.children,
      (element) =>
        element.type === View &&
        element.props.wrap === false &&
        getDocumentText(element.props.children).includes(
          translations.pt.education.title,
        ),
    );

    expect(experienceHeader?.props.minPresenceAhead).toBe(48);
    expect(experienceHighlight).toBeDefined();
    expect(educationSection).toBeDefined();
    expect(educationSection?.props.wrap).toBe(false);

    const sectionText = getDocumentText(educationSection?.props.children);
    expect(sectionText).toContain(translations.pt.education.title);
    expect(sectionText).toContain(translations.pt.education.university);
    expect(sectionText).toContain(translations.pt.education.degree);
    expect(sectionText).toContain(translations.pt.education.completion);
  });
});
