import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { Example } from './breadcrumb.examples';

describe('Breadcrumb', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('marks current page', () => { render(<Example />); expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument(); expect(screen.getByText('Details')).toHaveAttribute('aria-current', 'page'); expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/'); });
});
