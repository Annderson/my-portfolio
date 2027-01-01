import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import type { Profile } from '@/domain/entities/Profile';
import { TechStack } from './TechStack.component';

const stack: Profile['stack'] = {
  whatWork: 'What I do',
  mayStack: 'My stack',
  technologiesAndTools: 'Tools',
  categories: {
    frontend: 'Front-end',
    backend: 'Back-end',
    languages: 'Languages',
    testing: 'Testing',
    infrastructure: 'Cloud and infrastructure',
    stateManagement: 'State and data',
    tools: 'Tools',
  },
  experienceLevels: { high: 'Advanced', medium: 'Intermediate', low: 'Basic' },
};

describe('TechStack', () => {
  it('shows stack headings and technology labels', () => {
    render(<TechStack stack={stack} />);
    expect(screen.getByText('What I do')).toBeInTheDocument();
    expect(screen.getByText('My stack')).toBeInTheDocument();
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Front-end' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cloud and infrastructure' })).toBeInTheDocument();
    expect(screen.getByTitle('Redux-Saga - Advanced')).toBeInTheDocument();
    expect(screen.getByTitle('Redux-Persist - Advanced')).toBeInTheDocument();
    expect(screen.getByTitle('Cypress - Intermediate')).toBeInTheDocument();
    expect(screen.getAllByTitle(/ - (Advanced|Intermediate|Basic)$/)).toHaveLength(33);
  });
});
