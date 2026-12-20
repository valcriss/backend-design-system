import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './switch.examples';
import { Switch } from './switch';

describe('Switch', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('toggles the state', async () => { render(<Example />); await userEvent.click(screen.getByRole('switch')); expect(screen.getByRole('switch')).toBeChecked(); });
  it('applies variants without changing checked or disabled semantics', async () => {
    const onChange = vi.fn();
    const { rerender } = render(<Switch label="Maintenance" variant="danger" isSelected onChange={onChange} />);
    const control = screen.getByRole('switch', { name: 'Maintenance' });
    expect(control.closest('[data-variant]')).toHaveAttribute('data-variant', 'danger');
    expect(control).toBeChecked();
    await userEvent.click(control);
    expect(onChange).toHaveBeenCalledWith(false);
    rerender(<Switch label="Maintenance" variant="warning" isSelected isDisabled onChange={onChange} />);
    expect(control.closest('[data-variant]')).toHaveAttribute('data-variant', 'warning');
    expect(control).toBeDisabled();
  });
});
