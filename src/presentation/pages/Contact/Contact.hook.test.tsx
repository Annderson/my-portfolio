import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from '@/presentation/contexts/LanguageContext';
import { useContact } from './Contact.hook';

describe('useContact', () => {
  it('provides translated contact data when the app language changes', () => {
    localStorage.setItem('portfolio:language', 'pt');
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LanguageProvider>{children}</LanguageProvider>
    );
    const { result } = renderHook(() => ({ contact: useContact(), language: useLanguage() }), { wrapper });
    const portugueseSubtitle = result.current.contact.localesContact.subtitle;

    act(() => result.current.language.setLanguage('en'));

    expect(result.current.contact.localesContact.subtitle).not.toBe(portugueseSubtitle);
    expect(result.current.contact.localesContact.channels.length).toBeGreaterThan(0);
  });
});
