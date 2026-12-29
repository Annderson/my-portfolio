import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import Experiences from './Experiences';

describe('Experiences', () => {
  it('renders the timeline content', () => {
    renderWithProviders(<Experiences />);
    expect(screen.getByRole('heading', { name: 'Experiences' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  it('renders localized experience details in Portuguese', () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<Experiences />);
    expect(screen.getByRole('heading', { name: 'Experiências' })).toBeInTheDocument();
    expect(screen.getAllByText('São Paulo, Brasil').length).toBeGreaterThan(0);
  });
});
