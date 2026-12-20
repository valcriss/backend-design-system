import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './checkbox.examples';
import { Checkbox } from './checkbox';

describe('Checkbox', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('toggles with keyboard', async () => { render(<Example />); await userEvent.tab(); await userEvent.keyboard(' '); expect(screen.getByRole('checkbox')).toBeChecked(); });
  it('associates help and validation without changing the label', () => {
    render(<Checkbox label="Accept" isSelected={false} onChange={() => {}} description="Read the terms" error="Required" />);
    expect(screen.getByRole('checkbox', { name: 'Accept' })).toHaveAccessibleDescription('Read the terms Required');
  });
  it('applies the warning variant to selection independently of validation', () => {
    render(<Checkbox label="Accept" variant="warning" isSelected onChange={() => {}} error="Check value" />);
    const control = screen.getByRole('checkbox', { name: 'Accept' });
    expect(control.closest('[data-variant]')).toHaveAttribute('data-variant', 'warning');
    expect(control).toBeChecked();
    expect(control).toHaveAccessibleDescription('Check value');
  });
});
