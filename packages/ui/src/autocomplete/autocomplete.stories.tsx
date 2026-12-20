import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Autocomplete } from './autocomplete';
import type { AutocompleteProps } from './autocomplete';
import contract from './autocomplete.contract.json';

const meta = {
  title: 'Forms/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "City",
    name: "city",
    description: "",
    error: "",
    isDisabled: false,
    isRequired: false,
    placeholder: "Search for a city",
    toggleLabel: "Show cities",
    emptyMessage: "No matches",
    value: "",
    suggestions: [
      "Paris",
      "Lyon",
      "Nantes"
    ],
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<AutocompleteProps>();
    return <Autocomplete {...args} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


