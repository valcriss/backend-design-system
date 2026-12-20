import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Checkbox } from './checkbox';
import type { CheckboxProps } from './checkbox';
import contract from './checkbox.contract.json';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "Include archived requests",
    name: "includeArchived",
    description: "",
    error: "",
    isDisabled: false,
    isRequired: false,
    isSelected: false,
    isIndeterminate: false,
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<CheckboxProps>();
    return <Checkbox {...args} onChange={value => { args.onChange(value); updateArgs({ isSelected: value }); }} />;
  },
};


