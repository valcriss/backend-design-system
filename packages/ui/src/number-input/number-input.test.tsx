import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './number-input.examples';

describe('NumberInput', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('handles clearing and numeric entry', async () => { render(<Example />); const input = screen.getByRole('spinbutton'); await userEvent.clear(input); expect(input).toHaveValue(null); await userEvent.type(input, '12'); expect(input).toHaveValue(12); });
});
