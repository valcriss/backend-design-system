import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';

import { Example } from './table.examples';
import { Table } from './table';

describe('Table', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('uses table semantics and handles unavailable data', () => { const messages = { loading: 'Loading', error: 'Failed', empty: 'Empty', forbidden: 'Denied' }; const props = { label: 'Requests', columns: [{ id: 'title', label: 'Subject' }], rows: [{ id: '1', cells: { title: 'Request' } }], messages }; const { rerender } = render(<Table {...props} />); expect(screen.getByRole('table')).toBeInTheDocument(); for (const state of ['loading', 'empty', 'error', 'forbidden'] as const) { rerender(<Table {...props} state={state} />); expect(screen.queryByRole('table')).not.toBeInTheDocument(); expect(screen.getByText(messages[state])).toBeInTheDocument(); } rerender(<Table {...props} rows={[]} />); expect(screen.getByText('Empty')).toBeInTheDocument(); });
});
