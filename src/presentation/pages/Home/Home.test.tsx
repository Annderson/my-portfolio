import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import Home from './Home';

vi.mock('@react-three/fiber', () => ({
  Canvas: () => <div data-testid="canvas" />,
  useFrame: vi.fn(),
  useLoader: vi.fn(() => ({ clone: () => ({ repeat: { set: vi.fn() }, offset: { set: vi.fn() } }) })),
}));

vi.mock('@react-three/drei', () => ({ Stars: () => null, useCursor: vi.fn() }));

describe('Home', () => {
  it('renders the profile and technology sections', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('Anderson Lima')).toBeInTheDocument();
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
    const classicLayout = screen.getByRole('radio', { name: /Classic/ });
    fireEvent.click(classicLayout);
    expect(classicLayout).toBeChecked();
  }, 10_000);
});
