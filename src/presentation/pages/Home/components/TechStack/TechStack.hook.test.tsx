import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useTechStack } from './TechStack.hook';

describe('useTechStack', () => {
  it('becomes visible when its section intersects', () => {
    let onIntersect: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) { onIntersect = callback; }
      observe = observe;
      disconnect = disconnect;
    });
    function Harness() {
      const { isVisible, sectionRef } = useTechStack();
      return <section ref={sectionRef} data-visible={isVisible} />;
    }
    render(<Harness />);
    const section = document.querySelector('section');
    expect(section).toHaveAttribute('data-visible', 'false');
    expect(observe).toHaveBeenCalledWith(section);

    act(() => onIntersect?.([{ isIntersecting: true }]));
    expect(section).toHaveAttribute('data-visible', 'true');
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
