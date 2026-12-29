import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Providers } from '@/test/Providers';
import { useLanguage } from '@/presentation/contexts/LanguageContext';
import { useDefaultLayout } from './DefaultLayout.hook';

describe('useDefaultLayout', () => {
  it('provides navigation labels and toggles the menu', () => {
    localStorage.setItem('portfolio:language', 'en');
    const { result } = renderHook(() => useDefaultLayout(), { wrapper: Providers });

    expect(result.current.navList.length).toBeGreaterThan(0);
    expect(result.current.navList[0]?.label).toBe('Home');
    expect(result.current.isMenuOpen).toBe(false);

    act(() => result.current.toggleMenu());
    expect(result.current.isMenuOpen).toBe(true);
    act(() => result.current.closeMenu());
    expect(result.current.isMenuOpen).toBe(false);
  });

  it('updates navigation labels through the active language', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const { result } = renderHook(
      () => ({ layout: useDefaultLayout(), language: useLanguage() }),
      { wrapper: Providers },
    );
    expect(result.current.layout.navList[0]?.label).toBe('Início');

    act(() => result.current.language.setLanguage('en'));
    expect(result.current.layout.navList[0]?.label).toBe('Home');
  });
});
