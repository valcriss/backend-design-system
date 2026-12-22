import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { Example } from './text-area.examples';
import { TextArea } from './text-area';

describe('TextArea', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('keeps several lines', async () => {
    render(<Example />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Description' }), 'one{Enter}two');
    expect(screen.getByRole('textbox')).toHaveValue('one\ntwo');
  });
  it('marks an error and disables entry', () => {
    render(<TextArea label="Manifest" value="{}" isCode onChange={vi.fn()} error="Invalid" isDisabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });
});
