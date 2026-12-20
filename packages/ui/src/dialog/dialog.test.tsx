import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { Dialog } from './dialog';
import { Example } from './dialog.examples';

describe('Dialog', () => {
  it('is hidden when closed', () => {
    render(<Dialog title="Edit record" closeLabel="Close" isOpen={false} onClose={vi.fn()}>Form</Dialog>);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  it('is named and calls onClose from the close button', async () => {
    const onClose = vi.fn();
    render(<Dialog title="Edit record" closeLabel="Close" isOpen onClose={onClose}>Form</Dialog>);
    expect(screen.getByRole('dialog', { name: 'Edit record' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
  it('opens from the trigger, contains focus, closes with Escape and restores focus', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'New record' });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Create record' });
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });
  it('has no accessibility violations when open', async () => {
    render(<Dialog title="Edit record" closeLabel="Close" isOpen onClose={vi.fn()}>Form</Dialog>);
    expect((await axe.run(screen.getByRole('dialog'), { rules: { 'color-contrast': { enabled: false } } })).violations).toEqual([]);
  });
  it('discards a draft on Escape and persists only on submit', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'New record' });
    await userEvent.click(trigger);
    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Discard me');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.queryByText('Created: Discard me')).not.toBeInTheDocument();
    await userEvent.click(trigger);
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveValue('');
    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Saved record');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Created: Saved record')).toBeInTheDocument();
  });
});
