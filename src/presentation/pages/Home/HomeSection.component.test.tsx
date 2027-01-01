import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HomeSection } from './HomeSection.component';

describe('HomeSection', () => {
  it('transitions in and out as it enters and leaves the viewport', () => {
    let onIntersect: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        onIntersect = callback;
      }
      observe = vi.fn();
      disconnect = vi.fn();
    });

    const { container } = render(<HomeSection><h2>Section content</h2></HomeSection>);
    const section = container.querySelector('[data-home-section]');
    expect(section).toHaveAttribute('data-transition', 'hidden');

    act(() => onIntersect?.([{ isIntersecting: true }]));
    expect(section).toHaveAttribute('data-transition', 'entering');

    act(() => onIntersect?.([{ isIntersecting: false }]));
    expect(section).toHaveAttribute('data-transition', 'leaving');
  });
});
