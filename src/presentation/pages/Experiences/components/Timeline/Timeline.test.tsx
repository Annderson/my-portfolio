import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';

import { renderWithProviders } from '@/test/test-utils';
import { Timeline } from './Timeline.component';

describe('Timeline', () => {
  it('renders experience metadata, highlights, impact and technologies', () => {
    renderWithProviders(
      <Timeline
        impactLabel="Impacto:"
        items={[{
          id: 'role-1',
          role: 'Frontend Engineer',
          company: 'Example Co',
          period: '2022–2024',
          location: 'Remote',
          highlights: [{
            description: 'Built the application',
            impact: 'Improved delivery speed',
            technologies: ['React', 'TypeScript'],
          }],
        }]}
      />,
    );

    const list = screen.getAllByRole('list')[0]!;
    expect(within(list).getByText('Frontend Engineer')).toBeInTheDocument();
    expect(within(list).getByText('Example Co')).toBeInTheDocument();
    expect(within(list).getByText('Built the application')).toBeInTheDocument();
    expect(within(list).getByText('Impacto:')).toBeInTheDocument();
    expect(within(list).getByText('Improved delivery speed')).toBeInTheDocument();
    expect(within(list).getByText('TypeScript')).toBeInTheDocument();
  });

  it('renders an empty timeline when there are no experiences', () => {
    renderWithProviders(<Timeline impactLabel="Impacto:" items={[]} />);
    expect(screen.queryByText('Frontend Engineer')).not.toBeInTheDocument();
  });
});
