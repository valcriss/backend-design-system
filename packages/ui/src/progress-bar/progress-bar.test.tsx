import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { ProgressBar } from './progress-bar';
import { Example, UnknownProgress } from './progress-bar.examples';

describe('ProgressBar', () => {
  it('exposes labelled, determinate read-only progress', () => {
    render(<Example />);
    const bar = screen.getByRole('progressbar', { name: 'Import progress' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', '65');
    expect(bar).toHaveTextContent('65%');
  });
  it('clamps invalid percentages and handles non-finite numbers', () => {
    const { rerender } = render(<ProgressBar label="Task" value={-10} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '0');
    rerender(<ProgressBar label="Task" value={120} />);
    expect(bar).toHaveAttribute('aria-valuenow', '100');
    rerender(<ProgressBar label="Task" value={NaN} />);
    expect(bar).toHaveAttribute('aria-valuenow', '0');
  });
  it('does not expose a fabricated value when indeterminate', () => {
    render(<UnknownProgress />);
    const bar = screen.getByRole('progressbar', { name: 'Loading documents' });
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).not.toHaveTextContent('%');
  });
  it('retains the accessible name and value when text is hidden', () => {
    render(<ProgressBar label="Task" value={42} showLabel={false} showValue={false} />);
    const bar = screen.getByRole('progressbar', { name: 'Task' });
    expect(bar).toHaveAttribute('aria-valuenow', '42');
    expect(bar).not.toHaveTextContent('Task');
    expect(bar).not.toHaveTextContent('42%');
  });
  it('has no accessibility violations in either mode', async () => {
    const { container } = render(<><Example /><UnknownProgress /></>);
    expect((await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations).toEqual([]);
  });
});
