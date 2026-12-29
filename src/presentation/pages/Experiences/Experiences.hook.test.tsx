import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from '@/presentation/contexts/LanguageContext';
import { useExperiences } from './Experiences.hook';

describe('useExperiences', () => {
  it('returns localized experience content', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const wrapper = ({ children }: { children: React.ReactNode }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => ({ experiences: useExperiences(), language: useLanguage() }), { wrapper });
    const portugueseSubtitle = result.current.experiences.localesExperiences.subtitle;

    act(() => result.current.language.setLanguage('en'));

    expect(result.current.experiences.localesExperiences.subtitle).not.toBe(portugueseSubtitle);
    expect(result.current.experiences.localesExperiences.items.length).toBeGreaterThan(0);
  });
});
