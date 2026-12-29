import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider } from '@/presentation/contexts/LanguageContext';
import { useLanguageSwitcher } from './LanguageSwitcher.hook';

describe('useLanguageSwitcher', () => {
  it('toggles the menu and closes after selecting a language', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const { result } = renderHook(() => useLanguageSwitcher(), { wrapper: LanguageProvider });

    expect(result.current.isOpen).toBe(false);
    expect(result.current.selectedLanguage.code).toBe('pt');
    act(() => result.current.toggleOpen());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.selectLanguage('en'));
    expect(result.current.language).toBe('en');
    expect(result.current.selectedLanguage.code).toBe('en');
    expect(result.current.isOpen).toBe(false);
  });
});
