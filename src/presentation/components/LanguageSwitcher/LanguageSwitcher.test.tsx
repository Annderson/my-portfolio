import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/test-utils';
import { LanguageSwitcher } from './LanguageSwitcher.component';

describe('LanguageSwitcher', () => {
  it('switches the selected language', async () => {
    localStorage.setItem('portfolio:language', 'pt');
    renderWithProviders(<LanguageSwitcher />);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle language' }));
    expect(await screen.findByText('PT')).toBeInTheDocument();
  });
});
