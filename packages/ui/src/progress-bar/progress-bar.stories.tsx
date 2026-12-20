import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract } from '../../../../apps/storybook/.storybook/story-controls';
import { ProgressBar } from './progress-bar';
import contract from './progress-bar.contract.json';

const meta = {
  title: 'Display/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  args: { label: 'Import progress', value: 65, variant: 'primary', isIndeterminate: false, showLabel: true, showValue: true },
  argTypes: {
    ...controlsFromContract(contract),
    value: { ...controlsFromContract(contract)['value'], control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Indeterminate: Story = { args: { isIndeterminate: true, label: 'Loading documents' } };
export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: 'grid', gap: 'var(--ds-space-4)' }}>
    <ProgressBar label="Blocked" variant="danger" value={25} />
    <ProgressBar label="Attention required" variant="warning" value={45} />
    <ProgressBar label="In progress" variant="primary" value={65} />
    <ProgressBar label="Background task" variant="secondary" value={100} />
  </div>,
};
