import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './text-input.examples';
import { TextInput } from './text-input';

describe('TextInput', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('updates controlled text', async () => { render(<Example />); await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Jane'); expect(screen.getByRole('textbox')).toHaveValue('Jane'); });
  it('masks a password', () => { const { container } = render(<TextInput label="Password" type="password" value="secret" onChange={() => {}} />); expect(container.querySelector('input')).toHaveAttribute('type', 'password'); });
  it('associates errors and disables entry', () => { render(<TextInput label="Name" value="" onChange={() => {}} error="Required" isDisabled />); expect(screen.getByRole('textbox')).toBeDisabled(); expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true'); });
});
