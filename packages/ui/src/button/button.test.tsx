import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';
import * as examples from './button.examples';

describe('Button', () => {
  it('calls onPress on click', async () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Save</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is activated by keyboard (Enter and Space)', async () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Save</Button>);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('does not call onPress when disabled', async () => {
    const onPress = vi.fn();
    render(
      <Button isDisabled onPress={onPress}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ignores presses while pending but stays focusable', async () => {
    const onPress = vi.fn();
    render(
      <Button isPending onPress={onPress}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-pending', 'true');
    await userEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
    button.focus();
    expect(button).toHaveFocus();
  });

  it('defaults to type="button" so it never submits a form by accident', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('uses aria-label as accessible name for icon-only content', () => {
    render(
      <Button aria-label="Open actions menu">
        <span aria-hidden="true">...</span>
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Open actions menu' })).toBeInTheDocument();
  });
});

describe('Button examples', () => {
  for (const [name, Example] of Object.entries(examples)) {
    it(`${name} has no accessibility violations`, async () => {
      const { container } = render(<Example />);
      // jsdom does not compute layout or colors: contrast is checked in the browser (Storybook a11y).
      const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
      expect(results.violations).toEqual([]);
    });
  }
});
