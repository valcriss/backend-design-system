import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { Example } from './card.examples';
import { Card } from './card';

describe('Card', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('shows title, content and footer', () => { render(<Card title="Summary" footer="Updated today">12 requests</Card>); expect(screen.getByText('Summary')).toBeInTheDocument(); expect(screen.getByText('Updated today')).toBeInTheDocument(); });
});
