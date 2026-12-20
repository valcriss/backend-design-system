import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './select.examples';
import { Select } from './select';

describe('Select', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('opens the searchable option list', async () => { render(<Example />); await userEvent.click(screen.getByRole('button', { name: 'Show teams Team' })); expect(await screen.findByRole('option', { name: 'Operations' })).toBeInTheDocument(); await userEvent.click(screen.getByRole('option', { name: 'Operations' })); expect(screen.getByRole('combobox')).toHaveValue('Operations'); });
  it('filters options and supports keyboard selection', async () => {
    render(<Example />);
    await userEvent.type(screen.getByRole('combobox'), 'Prod');
    expect(await screen.findByRole('option', { name: 'Product' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Operations' })).not.toBeInTheDocument();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('combobox')).toHaveValue('Product');
  });
  it('passes the variant into the portalled selected options list', async () => {
    render(<Select label="Team" toggleLabel="Open" emptyMessage="None" variant="danger" value="ops" onChange={() => {}} options={[{ id: 'ops', label: 'Operations' }]} />);
    await userEvent.click(screen.getByRole('button'));
    expect(await screen.findByRole('listbox')).toHaveAttribute('data-variant', 'danger');
    expect(screen.getByRole('option', { name: 'Operations' })).toHaveAttribute('aria-selected', 'true');
  });
  it('matches the options popover to the complete control width', async () => {
    render(<Example />);
    const group = screen.getByRole('group');
    vi.spyOn(group, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 360, 32));
    await userEvent.click(screen.getByRole('button'));
    const list = await screen.findByRole('listbox');
    const popover = list.closest<HTMLElement>('[data-trigger="ComboBox"]');
    expect(popover).not.toBeNull();
    expect(popover?.style.getPropertyValue('--trigger-width')).toBe('360px');
    expect(popover?.style.width).toBe('var(--trigger-width)');
  });
});
