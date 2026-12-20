import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './pagination.examples';

describe('Pagination', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('moves between pages and disables boundaries', async () => { render(<Example />); expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled(); await userEvent.click(screen.getByRole('button', { name: 'Next page' })); expect(screen.getByText('Page 2 of 3')).toBeInTheDocument(); });
});
