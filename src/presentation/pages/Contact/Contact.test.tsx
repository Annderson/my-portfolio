import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import Contact from './Contact';

describe('Contact', () => {
  it('renders the maintenance message', () => {
    renderWithProviders(<Contact />);
    expect(screen.getByText('Tela em manutenção')).toBeInTheDocument();
  });
});
