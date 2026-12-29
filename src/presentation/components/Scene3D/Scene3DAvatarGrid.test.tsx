import { describe, expect, it, vi } from 'vitest';
import { fireEvent } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { Scene3DAvatarGrid } from './Scene3DAvatarGrid';

const { useCursorMock } = vi.hoisted(() => ({ useCursorMock: vi.fn() }));

vi.mock('@react-three/fiber', () => ({
  Canvas: () => <div data-testid="canvas" />,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({
    clone: () => ({ needsUpdate: false, repeat: { set: vi.fn() }, offset: { set: vi.fn() } }),
  })),
}));

vi.mock('@react-three/drei', () => ({ Stars: () => <span data-testid="stars" />, useCursor: useCursorMock }));

describe('Scene3DAvatarGrid', () => {
  it('creates 30 image tiles and toggles the cursor while hovered', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<Scene3DAvatarGrid imageUrl="avatar.png" />);
    expect(document.querySelectorAll('mesh')).toHaveLength(30);
    expect(useCursorMock).toHaveBeenLastCalledWith(false);
    const group = document.querySelector('group');
    expect(group).toBeInTheDocument();
    fireEvent.pointerOver(group!);
    expect(useCursorMock).toHaveBeenLastCalledWith(true);
    fireEvent.pointerOut(group!);
    expect(useCursorMock).toHaveBeenLastCalledWith(false);
  });
});
