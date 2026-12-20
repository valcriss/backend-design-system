import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract } from '../../../../apps/storybook/.storybook/story-controls';
import { Badge } from './badge';
import { ColumnExample, Example } from './badge.examples';
import contract from './badge.contract.json';

const meta = {
  title: 'Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    variant: "primary",
    children: "Active",
    isFullWidth: false,
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = { render: () => <Example />, parameters: { controls: { disable: true } } };
export const AlignedColumn: Story = { render: () => <ColumnExample />, parameters: { controls: { disable: true } } };

