import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Example } from './file-input.examples';
import { FileInput } from './file-input';

describe('FileInput', () => {
  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    expect(container.firstElementChild).toBeInTheDocument();
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });
  it('returns selected files', async () => { const onChange = vi.fn(); render(<FileInput label="Attachments" onChange={onChange} />); const file = new File(['report'], 'report.pdf', { type: 'application/pdf' }); await userEvent.upload(screen.getByLabelText('Attachments'), file); expect(onChange).toHaveBeenCalledWith([file]); });
});
