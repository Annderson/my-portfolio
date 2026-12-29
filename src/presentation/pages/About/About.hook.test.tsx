import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from '@/presentation/contexts/LanguageContext';
import { useAbout } from './About.hook';

describe('useAbout', () => {
  it('returns translated about content and updates when language changes', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const wrapper = ({ children }: { children: React.ReactNode }) => <LanguageProvider>{children}</LanguageProvider>;
    const { result } = renderHook(() => ({ about: useAbout(), language: useLanguage() }), { wrapper });
    const portugueseBio = result.current.about.localesAbout.bio[0];

    expect(portugueseBio).toBeTruthy();
    act(() => result.current.language.setLanguage('en'));
    expect(result.current.about.localesAbout.bio[0]).not.toBe(portugueseBio);
  });
});
