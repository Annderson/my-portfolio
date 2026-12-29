import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useWindowWidth } from './useWindowWidth';

describe('useWindowWidth', () => {
  it('tracks the window width after a resize', () => {
    let frameCallback: FrameRequestCallback | undefined;
    const frame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frameCallback = callback;
      return 1;
    });
    function Harness() {
      return <output>{useWindowWidth()}</output>;
    }
    render(<Harness />);
    act(() => frameCallback?.(0));
    expect(screen.getByText(String(window.innerWidth))).toBeInTheDocument();

    act(() => {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: 900 });
      window.dispatchEvent(new Event('resize'));
      frameCallback?.(1);
    });

    expect(screen.getByText('900')).toBeInTheDocument();
    expect(frame).toHaveBeenCalled();
  });
});
