import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { TechStackMarquee } from './TechStackMarquee.component';

describe('TechStackMarquee', () => {
  it('renders the scrolling stack labels twice for a seamless marquee', () => {
    renderWithProviders(<TechStackMarquee />);
    const groups = document.querySelectorAll('[aria-hidden="true"]');
    expect(groups).toHaveLength(2);
    expect(screen.getAllByText('React')).toHaveLength(2);
  });
});
