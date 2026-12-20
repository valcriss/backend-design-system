import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './tooltip.examples';

describe('Tooltip', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('opens on keyboard focus', async () => { render(<Example />); await userEvent.tab(); expect(screen.getByRole('button', { name: 'More information' })).toHaveFocus(); expect(await screen.findByRole('tooltip')).toHaveTextContent('Only administrators'); });
});
