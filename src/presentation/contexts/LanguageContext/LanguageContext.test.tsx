import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from './index';

describe('LanguageProvider', () => {
  it('loads the saved language and toggles it, updating browser language and storage', async () => {
    localStorage.setItem('portfolio:language', 'en');
    function Consumer() {
      const { language, toggleLanguage } = useLanguage();
      return <button onClick={toggleLanguage}>{language}</button>;
    }

    render(<LanguageProvider><Consumer /></LanguageProvider>);

    fireEvent.click(screen.getByRole('button', { name: 'en' }));
    expect(await screen.findByRole('button', { name: 'pt' })).toBeInTheDocument();
    expect(localStorage.getItem('portfolio:language')).toBe('pt');
    expect(document.documentElement.lang).toBe('pt');
  });
});
