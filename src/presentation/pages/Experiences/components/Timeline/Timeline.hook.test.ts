import { describe, expect, it } from 'vitest';

import { getHighlightOffsets, HIGHLIGHT_LEAD, HIGHLIGHT_STEP, MAX_HIGHLIGHT_DELAY, useTimeline } from './Timeline.hook';
import type { ExperienceItem } from '@/domain/entities/Experience';
import { renderHook } from '@testing-library/react';

const items: ExperienceItem[] = [
  { id: 'one', role: 'One', company: 'A', period: '2020', location: 'Remote', highlights: [{ description: 'a', impact: '', technologies: [] }, { description: 'b', impact: '', technologies: [] }] },
  { id: 'two', role: 'Two', company: 'B', period: '2021', location: 'Remote', highlights: [{ description: 'c', impact: '', technologies: [] }] },
];

describe('useTimeline', () => {
  it('counts highlight offsets across experience items', () => {
    expect(getHighlightOffsets(items)).toEqual([0, 2]);
    expect(getHighlightOffsets([])).toEqual([]);
  });

  it('stagger highlights and caps the delay', () => {
    const { result } = renderHook(() => useTimeline({ items }));

    expect(result.current.getHighlightDelay(0, 0)).toBe(HIGHLIGHT_LEAD);
    expect(result.current.getHighlightDelay(0, 1)).toBeCloseTo(HIGHLIGHT_LEAD + HIGHLIGHT_STEP);
    expect(result.current.getHighlightDelay(1, 0)).toBeCloseTo(HIGHLIGHT_LEAD + 2 * HIGHLIGHT_STEP);
    expect(result.current.getHighlightDelay(50, 50)).toBe(HIGHLIGHT_LEAD + MAX_HIGHLIGHT_DELAY);
  });
});
