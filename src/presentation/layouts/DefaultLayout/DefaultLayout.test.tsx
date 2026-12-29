import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { DefaultLayout } from './DefaultLayout';

describe('DefaultLayout', () => {
  it('renders the navigation and outlet', () => {
    renderWithProviders(<DefaultLayout />);
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'HOME' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Idioma: English' })).toBeInTheDocument();
  });

  it('opens the mobile navigation modal from the menu button', () => {
    const { container } = renderWithProviders(<DefaultLayout />);
    // jsdom does not apply the mobile media query, so query the CSS-hidden control directly.
    fireEvent.click(container.querySelector<HTMLButtonElement>('[aria-label="Abrir menu"]')!);

    expect(container.querySelector('[role="dialog"]')).toBeInTheDocument();
    expect(container.querySelector('[aria-label="Fechar menu"]')).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes the mobile navigation when Escape is pressed', () => {
    const { container } = renderWithProviders(<DefaultLayout />);
    fireEvent.click(container.querySelector<HTMLButtonElement>('[aria-label="Abrir menu"]')!);
    expect(container.querySelector('[role="dialog"]')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(container.querySelector('[role="dialog"]')).not.toBeInTheDocument();
  });
});
