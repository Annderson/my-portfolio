import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useRevealOnScroll } from './useRevealOnScroll';

describe('useRevealOnScroll', () => {
  it('reveals once and disconnects after intersection', () => {
    let callback: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb: (entries: { isIntersecting: boolean }[]) => void) { callback = cb; }
      observe = vi.fn();
      disconnect = disconnect;
    });
    function Harness() {
      const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();
      return <div ref={ref} data-visible={isVisible} />;
    }

    const { container } = render(<Harness />);
    expect(container.firstElementChild).toHaveAttribute('data-visible', 'false');

    act(() => callback?.([{ isIntersecting: true }]));
    expect(container.firstElementChild).toHaveAttribute('data-visible', 'true');
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it('can hide again when leaving the viewport in enter mode', () => {
    let callback: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
    let observerOptions: IntersectionObserverInit | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(
        cb: (entries: { isIntersecting: boolean }[]) => void,
        options: IntersectionObserverInit,
      ) {
        callback = cb;
        observerOptions = options;
      }
      observe = vi.fn();
      disconnect = disconnect;
    });
    function Harness() {
      const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
        mode: 'enter',
        rootMargin: '12px',
        threshold: 0.5,
      });
      return <div ref={ref} data-visible={isVisible} />;
    }

    const { container, unmount } = render(<Harness />);
    expect(observerOptions).toEqual({ rootMargin: '12px', threshold: 0.5 });

    act(() => callback?.([{ isIntersecting: true }]));
    expect(container.firstElementChild).toHaveAttribute('data-visible', 'true');
    expect(disconnect).not.toHaveBeenCalled();

    act(() => callback?.([{ isIntersecting: false }]));
    expect(container.firstElementChild).toHaveAttribute('data-visible', 'false');

    unmount();
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it('keeps content visible when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    function Harness() {
      const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>();
      return <div ref={ref} data-visible={isVisible} />;
    }

    const { container } = render(<Harness />);
    expect(container.firstElementChild).toHaveAttribute('data-visible', 'true');
  });
});
