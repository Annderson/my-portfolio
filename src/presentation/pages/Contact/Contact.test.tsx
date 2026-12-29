import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import Contact from './Contact';

describe('Contact', () => {
  it('renders the contact channels and their links', () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<Contact />);
    expect(screen.getByRole('heading', { name: 'Vamos conversar?' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /E-mail: anderson\.rl\.tr@gmail\.com/i }))
      .toHaveAttribute('href', 'mailto:anderson.rl.tr@gmail.com');
    expect(screen.getByRole('link', { name: /WhatsApp: \+55 \(19\) 99299-9539/i }))
      .toHaveAttribute('href', 'https://wa.me/5519992999539');
    expect(screen.getByRole('link', { name: /LinkedIn: https:\/\/www\.linkedin\.com\/in\/anderson-r-lima\//i }))
      .toHaveAttribute('href', 'https://www.linkedin.com/in/anderson-r-lima/');
    expect(screen.getByRole('link', { name: /GitHub: https:\/\/github\.com\/Annderson/i }))
      .toHaveAttribute('href', 'https://github.com/Annderson');
  });

  it('renders the English heading and all configured contact channels', () => {
    localStorage.setItem('portfolio:language', 'en');
    renderWithProviders(<Contact />);
    expect(screen.getByRole('heading', { name: 'Let\'s talk?' })).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(4);
    expect(screen.getByRole('link', { name: /Email: anderson\.rl\.tr@gmail\.com/i })).toHaveAttribute('href', 'mailto:anderson.rl.tr@gmail.com');
  });
});
