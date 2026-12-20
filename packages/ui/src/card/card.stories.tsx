import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract } from '../../../../apps/storybook/.storybook/story-controls';
import { Card } from './card';
import contract from './card.contract.json';

const meta = {
  title: 'Display/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: "Open requests",
    variant: "primary",
    children: "12 requests awaiting review",
    footer: "Updated today",
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


export const Variants = { render: () => (
  <div style={{ display: 'grid', gap: 'var(--ds-space-3)' }}>
    <Card title="Rejected requests" variant="danger">2</Card>
    <Card title="Pending requests" variant="warning">7</Card>
    <Card title="In progress" variant="primary">5</Card>
    <Card title="Archived requests" variant="secondary">19</Card>
  </div>
), parameters: { controls: { disable: true } } } satisfies StoryObj;

