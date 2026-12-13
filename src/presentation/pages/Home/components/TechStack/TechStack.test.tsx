import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import type { Profile } from '@/domain/entities/Profile';
import { renderWithProviders } from '@/test/test-utils';
import { TechStack } from './TechStack.component';

const stack: Profile['stack'] = {
  whatWork: 'What I do',
  mayStack: 'My stack',
  technologiesAndTools: 'Tools',
};

describe('TechStack', () => {
  it('shows stack headings and technology labels', () => {
    renderWithProviders(<TechStack stack={stack} />);
    expect(screen.getByText('What I do')).toBeInTheDocument();
    expect(screen.getByText('My stack')).toBeInTheDocument();
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
  });
});
