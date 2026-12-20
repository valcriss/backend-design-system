import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { Example } from './sidebar.examples';

describe('Sidebar', () => {
  it('renders actual links and identifies the current page', () => {
    render(<Example />);
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Requests' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings');
  });
  it('collapses and expands while retaining named links', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Collapse navigation' }));
    expect(screen.getByRole('button', { name: 'Expand navigation' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: 'Requests' })).toHaveAttribute('title', 'Requests');
    expect(screen.getByRole('link', { name: 'Requests' })).toHaveTextContent('');
    await userEvent.click(screen.getByRole('button', { name: 'Expand navigation' }));
    expect(screen.getByRole('link', { name: 'Requests' })).toHaveTextContent('Requests');
  });
  it('has no accessibility violations in either state', async () => {
    const { container } = render(<Example />);
    const options = { rules: { 'color-contrast': { enabled: false } } };
    expect((await axe.run(container, options)).violations).toEqual([]);
    await userEvent.click(screen.getByRole('button', { name: 'Collapse navigation' }));
    expect((await axe.run(container, options)).violations).toEqual([]);
  });
});
