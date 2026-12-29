import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StaticContactRepository } from '@/infrastructure/repositories/StaticContactRepository';
import { StaticExperiencesRepository } from '@/infrastructure/repositories/StaticExperiencesRepository';
import { StaticProfileRepository } from '@/infrastructure/repositories/StaticProfileRepository';
import { useResumeDownload } from './ResumeDownloadSection.hook';

describe('useResumeDownload', () => {
  it('starts with the classic layout and exposes localized layout options', () => {
    const props = {
      language: 'pt' as const,
      profile: new StaticProfileRepository().get('pt'),
      experiences: new StaticExperiencesRepository().get('pt'),
      contact: new StaticContactRepository().get('pt'),
      technologies: [],
    };
    const { result } = renderHook(() => useResumeDownload(props));

    expect(result.current.layout).toBe('classic');
    expect(result.current.isGenerating).toBe(false);
    expect(result.current.hasError).toBe(false);
    expect(result.current.layoutOptions).toHaveLength(4);
    expect(result.current.layoutOptions.map(({ value }) => value)).toEqual(['modern', 'classic', 'ats', 'combined']);

    act(() => result.current.setLayout('ats'));
    expect(result.current.layout).toBe('ats');
  });
});
