import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { ColumnExample, Example } from './badge.examples';

describe('Badge', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('renders all semantic labels', () => { render(<Example />); expect(screen.getByText('Rejected')).toBeInTheDocument(); expect(screen.getByText('Archived')).toBeInTheDocument(); expect(screen.getByText('Approved')).toBeInTheDocument(); });
  it('uses the parent column width only when requested', () => {
    const { rerender } = render(<Example />);
    expect(screen.getByText('Archived')).not.toHaveAttribute('data-full-width');
    rerender(<ColumnExample />);
    for (const label of ['Active', 'Pending review', 'Rejected', 'Archived']) {
      expect(screen.getByText(label)).toHaveAttribute('data-full-width', 'true');
    }
  });
});
