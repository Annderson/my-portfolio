import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { DefaultLayout } from './DefaultLayout';

describe('DefaultLayout', () => {
  it('renders the navigation and outlet', () => {
    renderWithProviders(<DefaultLayout />);
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'HOME' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Toggle language' })).toBeInTheDocument();
  });
});
