import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { TextInput } from './text-input';
import type { TextInputProps } from './text-input';
import contract from './text-input.contract.json';

const meta = {
  title: 'Forms/TextInput',
  component: TextInput,
  tags: ['autodocs'],
  args: {
    label: "Name",
    name: "fullName",
    description: "Enter the full name.",
    error: "",
    isDisabled: false,
    isRequired: false,
    value: "",
    placeholder: "Jane Doe",
    autoComplete: "name",
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<TextInputProps>();
    return <TextInput {...args} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


