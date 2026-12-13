import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { renderWithProviders } from '@/test/test-utils';
import { Scene3D } from './Scene3D.component';

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: ReactNode }) => <div data-testid="canvas">{children}</div>,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({
    clone: () => ({ needsUpdate: false, repeat: { set: vi.fn() }, offset: { set: vi.fn() } }),
  })),
}));

vi.mock('@react-three/drei', () => ({ Stars: () => <span data-testid="stars" />, useCursor: vi.fn() }));

describe('Scene3D', () => {
  it('renders the scene canvas and star field', () => {
    renderWithProviders(<Scene3D />);
    expect(screen.getByTestId('canvas')).toBeInTheDocument();
    expect(screen.getByTestId('stars')).toBeInTheDocument();
  });
});
