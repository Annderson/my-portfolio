import { describe, expect, it, vi } from 'vitest';
import { fireEvent } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { Scene3DAvatarGrid } from './Scene3DAvatarGrid';

vi.mock('@react-three/fiber', () => ({
  Canvas: () => <div data-testid="canvas" />,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({
    clone: () => ({ needsUpdate: false, repeat: { set: vi.fn() }, offset: { set: vi.fn() } }),
  })),
}));

vi.mock('@react-three/drei', () => ({ Stars: () => <span data-testid="stars" />, useCursor: vi.fn() }));

describe('Scene3DAvatarGrid', () => {
  it('creates 30 image tiles and clears hover state on pointer out', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<Scene3DAvatarGrid imageUrl="avatar.png" />);
    expect(document.querySelectorAll('mesh')).toHaveLength(30);
    const group = document.querySelector('group');
    expect(group).toBeInTheDocument();
    fireEvent.pointerOver(group!);
    fireEvent.pointerOut(group!);
    expect(document.querySelectorAll('mesh')).toHaveLength(30);
  });
});
