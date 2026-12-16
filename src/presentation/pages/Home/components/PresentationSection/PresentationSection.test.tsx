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
  contacts: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/test' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/test' },
    { id: 'email', label: 'Email', url: 'mailto:test@example.com' },
  ],
  stack: { whatWork: 'What I do', mayStack: 'My stack', technologiesAndTools: 'Tools' },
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
    renderWithProviders(<PresentationSection profile={profile} />);
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(3);
  });
});
