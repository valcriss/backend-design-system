import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './radio.examples';

describe('Radio', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('selects one option', async () => { render(<Example />); await userEvent.click(screen.getByRole('radio', { name: 'Urgent' })); expect(screen.getByRole('radio', { name: 'Urgent' })).toBeChecked(); expect(screen.getByRole('radio', { name: 'Normal' })).not.toBeChecked(); });
});
