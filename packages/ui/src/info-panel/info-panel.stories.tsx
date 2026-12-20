import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract } from '../../../../apps/storybook/.storybook/story-controls';
import { InfoPanel } from './info-panel';
import contract from './info-panel.contract.json';

const meta = {
  title: 'Display/InfoPanel',
  component: InfoPanel,
  tags: ['autodocs'],
  args: {
    variant: "warning",
    title: "Review required",
    children: "Check the submitted information.",
    announce: false,
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof InfoPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


export const Variants = { render: () => (
  <div style={{ display: 'grid', gap: 'var(--ds-space-3)' }}>
    <InfoPanel variant="danger" title="Error">Unable to save the request.</InfoPanel>
    <InfoPanel variant="warning" title="Review required">Verify the submitted information.</InfoPanel>
    <InfoPanel variant="primary" title="Information">Your request is being reviewed.</InfoPanel>
    <InfoPanel variant="secondary" title="Notes">Additional context for the request.</InfoPanel>
  </div>
), parameters: { controls: { disable: true } } } satisfies StoryObj;

