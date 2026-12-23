import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { Example } from './tabs.examples';

describe('Tabs', () => {
  it('shows the panel of the selected tab, by pointer and by keyboard', async () => {
    render(<Example />);
    expect(screen.getByRole('tab', { name: 'All 3' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(screen.getByRole('tab', { name: 'People 2' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('people');
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Places 1' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('places');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Example />);
    expect((await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations).toEqual([]);
  });
});
