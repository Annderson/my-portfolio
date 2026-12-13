import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import About from './About';

describe('About', () => {
  it('renders the title and biography', () => {
    renderWithProviders(<About />);
    expect(screen.getByText('About me')).toBeInTheDocument();
    expect(screen.getByText(/I hold a degree/i)).toBeInTheDocument();
  });
});
