import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/test-utils';
import { LanguageSwitcher } from './LanguageSwitcher.component';

describe('LanguageSwitcher', () => {
  it('switches the selected language from the options list', async () => {
    localStorage.setItem('portfolio:language', 'en');
    renderWithProviders(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole('button', { name: 'Idioma: English' }));
    expect(screen.getByRole('listbox', { name: 'Selecionar idioma' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('option', { name: 'Português' }));

    expect(await screen.findByRole('button', { name: 'Idioma: Português' })).toBeInTheDocument();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('closes the options when Escape is pressed', () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole('button', { name: 'Idioma: Português' }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('closes the options when clicking outside', () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<><LanguageSwitcher /><button>Fora</button></>);

    fireEvent.click(screen.getByRole('button', { name: 'Idioma: Português' }));
    fireEvent.mouseDown(screen.getByRole('button', { name: 'Fora' }));

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
