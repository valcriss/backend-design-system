import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Select } from './select';
import type { SelectProps } from './select';
import contract from './select.contract.json';

const meta = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "Team",
    name: "team",
    description: "",
    error: "",
    isDisabled: false,
    isRequired: false,
    placeholder: "Select a team",
    toggleLabel: "Show teams",
    emptyMessage: "No teams",
    value: "ops",
    options: [
      {
        "id": "ops",
        "label": "Operations"
      },
      {
        "id": "product",
        "label": "Product"
      },
      {
        "id": "security",
        "label": "Security"
      }
    ],
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<SelectProps>();
    return <Select {...args} value={args.value || null} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


