import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { UserMenu } from './user-menu';
import { Example } from './user-menu.examples';
import { Dialog } from '../dialog/dialog';

describe('UserMenu', () => {
  it('renders identity and generated initials', () => {
    render(<Example />);
    expect(screen.getByRole('button', { name: 'Account menu : Alex Morgan' })).toHaveTextContent('Alex Morgan');
    expect(screen.getByText('AM')).toBeInTheDocument();
    expect(screen.getByText('Administrator')).toBeInTheDocument();
  });
  it('uses initials when the image fails', () => {
    const { container } = render(<UserMenu name="Alex Morgan" avatarUrl="/avatar.png" label="Account menu" items={[{ id: 'profile', label: 'My profile' }]} />);
    const img = container.querySelector('img')!;
    expect(img).toHaveAttribute('src', '/avatar.png');
    fireEvent.error(img);
    expect(screen.getByText('AM')).toBeInTheDocument();
  });
  it('opens with keyboard, calls the selected action and closes', async () => {
    const onAction = vi.fn();
    render(<UserMenu name="Alex Morgan" label="Account menu" items={[{ id: 'profile', label: 'My profile' }, { id: 'disabled', label: 'Unavailable', isDisabled: true }]} onAction={onAction} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    expect(onAction).toHaveBeenCalledWith('profile');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
  it('has no accessibility violations when open', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Account menu : Alex Morgan' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect((await axe.run(screen.getByRole('menu'), { rules: { 'color-contrast': { enabled: false } } })).violations).toEqual([]);
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
  it('sizes the open popover to the measured trigger width', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Account menu : Alex Morgan' });
    vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 240, 48));
    await userEvent.click(trigger);
    const menu = await screen.findByRole('menu');
    const popover = menu.closest<HTMLElement>('[data-trigger="MenuTrigger"]');
    expect(popover).not.toBeNull();
    expect(popover?.style.getPropertyValue('--trigger-width')).toBe('240px');
    expect(popover?.style.width).toBe('var(--trigger-width)');
  });
  it('can open an account settings dialog from a menu action and dismiss it with Escape', async () => {
    function AccountSettingsExample() {
      const [open, setOpen] = useState(false);
      return <><UserMenu name="Alex Morgan" label="Account menu" items={[{ id: 'preferences', label: 'Preferences' }]} onAction={() => setOpen(true)} /><Dialog title="Preferences" closeLabel="Close" isOpen={open} onClose={() => setOpen(false)}>Account settings</Dialog></>;
    }
    render(<AccountSettingsExample />);
    const trigger = screen.getByRole('button', { name: 'Account menu : Alex Morgan' });
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Preferences' }));
    expect(await screen.findByRole('dialog', { name: 'Preferences' })).toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});
