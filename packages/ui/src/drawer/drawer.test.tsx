import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { Drawer } from './drawer';
import { Example } from './drawer.examples';

describe('Drawer', () => {
  it('is hidden when closed', () => {
    render(<Drawer title="Preview" closeLabel="Close" isOpen={false} onClose={vi.fn()}>Content</Drawer>);
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('takes focus, closes with Escape and gives focus back', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Preview' });
    await userEvent.click(trigger);
    expect(screen.getByRole('complementary', { name: 'Preview' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('leaves the page usable, and stays on Escape once pinned', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Preview' }));
    await userEvent.click(screen.getByRole('button', { name: 'Pin the panel' }));
    expect(screen.getByRole('button', { name: 'Unpin the panel' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('complementary')).toHaveAttribute('data-pinned');
    expect(screen.getByRole('button', { name: 'Preview' })).toBeEnabled();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    render(<Drawer title="Preview" closeLabel="Close" isOpen onClose={vi.fn()} onPinnedChange={vi.fn()} pinLabel="Pin" unpinLabel="Unpin">Content</Drawer>);
    expect((await axe.run(screen.getByRole('complementary'), { rules: { 'color-contrast': { enabled: false } } })).violations).toEqual([]);
  });
});
