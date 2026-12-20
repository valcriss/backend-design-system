import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './tags.examples';

describe('Tags', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('removes only the requested tag', async () => { render(<Example />); await userEvent.click(screen.getByRole('button', { name: 'Remove Urgent' })); expect(screen.queryByText('Urgent')).not.toBeInTheDocument(); expect(screen.getByText('Operations')).toBeInTheDocument(); });
});
