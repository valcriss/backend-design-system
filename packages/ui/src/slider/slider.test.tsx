import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Slider } from './slider';
import { Example } from './slider.examples';

describe('Slider', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('exposes range and value', async () => { render(<Example />); const slider = screen.getByRole('slider'); expect(slider).toHaveValue('50'); expect(slider).toHaveAttribute('min', '0'); await userEvent.tab(); expect(slider).toHaveFocus(); });
  it('shows and announces a formatted value', () => {
    render(<Slider label="Length" value={2} min={0} max={3} onChange={() => {}} formatValue={step => `${step * 30} min`} />);
    expect(screen.getByRole('status')).toHaveTextContent('60 min');
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '60 min');
  });
});
