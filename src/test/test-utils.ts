import type { ReactNode } from 'react';
import { render } from '@testing-library/react';

import { Providers } from './Providers';

export function renderWithProviders(ui: ReactNode) {
  return render(ui, { wrapper: Providers });
}
