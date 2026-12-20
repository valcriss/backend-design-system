import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { NumberInput } from './number-input';
import type { NumberInputProps } from './number-input';
import contract from './number-input.contract.json';

const meta = {
  title: 'Forms/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  args: {
    label: "Quantity",
    name: "quantity",
    description: "Enter a quantity from 1 to 100.",
    error: "",
    isDisabled: false,
    isRequired: false,
    value: 3,
    min: 1,
    max: 100,
    step: 1,
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<NumberInputProps>();
    return <NumberInput {...args} value={args.value ?? null} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


