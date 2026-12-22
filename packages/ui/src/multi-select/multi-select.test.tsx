import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { Example } from './multi-select.examples';
import { MultiSelect } from './multi-select';

describe('MultiSelect', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('selects several options', async () => {
    render(<Example />);
    await userEvent.selectOptions(screen.getByRole('listbox', { name: 'Teams' }), ['design', 'support']);
    expect(screen.getAllByRole<HTMLOptionElement>('option').filter(option => option.selected)).toHaveLength(2);
  });
  it('is disabled with its error', () => {
    render(<MultiSelect label="Teams" value={[]} options={[]} onChange={vi.fn()} error="Required" isDisabled />);
    expect(screen.getByRole('listbox')).toBeDisabled();
  });
});
