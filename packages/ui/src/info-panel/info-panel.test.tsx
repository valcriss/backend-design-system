import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { Example } from './info-panel.examples';
import { InfoPanel } from './info-panel';

describe('InfoPanel', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('announces danger on request', () => { render(<InfoPanel variant="danger" announce>Unable to save</InfoPanel>); expect(screen.getByRole('alert')).toHaveTextContent('Unable to save'); });
});
