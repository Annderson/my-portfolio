import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from '@/presentation/contexts/LanguageContext';
import { useHome } from './Home.hook';

describe('useHome', () => {
  it('returns profile and localized sections for the active language', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const wrapper = ({ children }: { children: React.ReactNode }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => ({ home: useHome(), language: useLanguage() }), { wrapper });
    const portugueseRole = result.current.home.profile.role;

    expect(result.current.home.language).toBe('pt');
    expect(result.current.home.profile.presentation.welcome).toBe('Olá, seja bem-vindo!');
    expect(result.current.home.profile.softSkills.items).toHaveLength(6);
    expect(result.current.home.profile.languages.items).toEqual([
      { code: 'pt', name: 'Português', level: 'native' },
      { code: 'en', name: 'Inglês', level: 'intermediate' },
    ]);
    expect(result.current.home.localesExperiences.items.length).toBeGreaterThan(0);
    act(() => result.current.language.setLanguage('en'));

    expect(result.current.home.language).toBe('en');
    expect(result.current.home.profile.role).not.toBe(portugueseRole);
    expect(result.current.home.profile.presentation.welcome).toBe('Hello, welcome!');
    expect(result.current.home.profile.softSkills.items[1]?.title).toBe('Logical thinking');
    expect(result.current.home.profile.languages.levelLabels.intermediate).toBe('Intermediate');
  });
});
