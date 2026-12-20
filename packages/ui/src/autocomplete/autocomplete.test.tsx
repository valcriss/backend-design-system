import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './autocomplete.examples';

describe('Autocomplete', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('accepts typed custom text', async () => { render(<Example />); await userEvent.type(screen.getByRole('combobox'), 'Tours'); expect(screen.getByRole('combobox')).toHaveValue('Tours'); });
  it('filters suggestions and accepts a selection', async () => {
    render(<Example />);
    await userEvent.type(screen.getByRole('combobox'), 'Ly');
    expect(await screen.findByRole('option', { name: 'Lyon' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Paris' })).not.toBeInTheDocument();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('combobox')).toHaveValue('Lyon');
  });
  it('matches the suggestion popover to the complete control width', async () => {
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
