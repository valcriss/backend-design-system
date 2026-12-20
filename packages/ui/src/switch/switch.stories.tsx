import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Switch } from './switch';
import type { SwitchProps } from './switch';
import contract from './switch.contract.json';

const meta = {
  title: 'Forms/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "Notifications",
    name: "notifications",
    isSelected: false,
    isDisabled: false,
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<SwitchProps>();
    return <Switch {...args} onChange={value => { args.onChange(value); updateArgs({ isSelected: value }); }} />;
  },
};

export const Danger: Story = { ...Playground, args: { label: 'Maintenance mode', variant: 'danger', isSelected: true } };
export const Warning: Story = { ...Playground, args: { label: 'Restricted mode', variant: 'warning', isSelected: true } };
export const Secondary: Story = { ...Playground, args: { label: 'Optional setting', variant: 'secondary', isSelected: true } };


