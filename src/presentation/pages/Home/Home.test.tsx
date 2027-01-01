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
    const { container } = renderWithProviders(<Home />);
    expect(screen.getByText('Anderson Lima')).toBeInTheDocument();
    expect(screen.getByText('Hello, welcome!')).toBeInTheDocument();
    expect(screen.getByText(/over 8 years of experience building scalable/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Soft Skills' })).toBeInTheDocument();
    expect(screen.getByText('Communication')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Learn more about me' })).toHaveAttribute('href', '/about');
    expect(screen.getByTitle('React - Advanced')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
    expect(screen.getByText(/PUC-Campinas/)).toBeInTheDocument();
    expect(container.querySelectorAll('[data-home-section]')).toHaveLength(4);
    expect(container.querySelectorAll('[data-home-marquee]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-education-card]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-resume-card]')).toHaveLength(1);
    const classicLayout = screen.getByRole('radio', { name: /Classic/ });
    fireEvent.click(classicLayout);
    expect(classicLayout).toBeChecked();
  }, 10_000);
});
