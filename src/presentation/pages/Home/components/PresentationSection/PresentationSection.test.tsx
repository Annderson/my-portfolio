import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import type { Profile } from '@/domain/entities/Profile';
import { renderWithProviders } from '@/test/test-utils';
import { PresentationSection } from './PresentationSection.component';

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: ReactNode }) => <div data-testid="canvas">{children}</div>,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({ clone: () => ({ repeat: { set: vi.fn() }, offset: { set: vi.fn() } }) })),
}));

vi.mock('@react-three/drei', () => ({ Stars: () => null, useCursor: vi.fn() }));

const profile: Profile = {
  name: 'Test User',
  role: 'Frontend Developer',
  presentation: { welcome: 'Hello', introduction: 'Intro' },
  softSkills: {
    eyebrow: 'Beyond tech', title: 'Soft Skills', description: 'People skills', aboutLabel: 'About',
    items: [{ title: 'Communication', description: 'Clear communication' }],
  },
  languages: {
    title: 'Languages',
    levelLabels: { native: 'Native', fluent: 'Fluent', advanced: 'Advanced', intermediate: 'Intermediate', basic: 'Basic' },
    items: [
      { code: 'pt', name: 'Portuguese', level: 'native' },
      { code: 'en', name: 'English', level: 'intermediate' },
    ],
  },
  contacts: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/test' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/test' },
    { id: 'email', label: 'Email', url: 'mailto:test@example.com' },
  ],
  stack: {
    whatWork: 'What I do', mayStack: 'My stack', technologiesAndTools: 'Tools',
    categories: {
      frontend: 'Front-end', backend: 'Back-end', languages: 'Languages', testing: 'Testing',
      infrastructure: 'Infrastructure', stateManagement: 'State', tools: 'Tools',
    },
    experienceLevels: { high: 'Advanced', medium: 'Intermediate', low: 'Basic' },
  },
  resume: {
    title: 'Resume', description: '', downloadLabel: '', preparingLabel: '', errorLabel: '',
    experienceSection: '', contactSection: '', technologiesLabel: '', layoutLegend: '',
    modernLayout: '', modernLayoutDescription: '', classicLayout: '', classicLayoutDescription: '',
    atsLayout: '', atsLayoutDescription: '', combinedLayout: '', combinedLayoutDescription: '',
    technologySection: '', advancedLevel: '', intermediateLevel: '', basicLevel: '',
  },
  education: { title: '', university: '', faculty: '', degree: '', completion: '' },
};

describe('PresentationSection', () => {
  it('shows profile details and contact links', () => {
    renderWithProviders(
      <PresentationSection
        profile={profile}
        welcomeMessage="Hello, welcome!"
        introduction="I build useful web and mobile products."
      />,
    );
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('Hello, welcome!')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText('I build useful web and mobile products.')).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/test');
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:test@example.com');
  });
});
