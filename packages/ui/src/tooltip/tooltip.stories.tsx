import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { Tooltip } from './tooltip';
import contract from './tooltip.contract.json';

const meta = {
  title: 'Display/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: {
    label: "More information",
    content: "Only administrators can change this setting.",
    placement: "top",
    children: "",
    onPress: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: args => <Tooltip {...args} children={args.children || undefined} />,
};


