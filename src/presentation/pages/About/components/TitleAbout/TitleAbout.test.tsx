import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { TitleAbout } from './TitleAbout.component';

describe('TitleAbout', () => {
  it('renders the supplied heading', () => {
    renderWithProviders(<TitleAbout text="About me" />);
    expect(screen.getByText('About me')).toBeInTheDocument();
  });

  it('keeps the title accessible as a heading', () => {
    renderWithProviders(<TitleAbout text="Sobre mim" />);
    expect(screen.getByRole('heading', { name: 'Sobre mim' })).toBeInTheDocument();
  });
});
