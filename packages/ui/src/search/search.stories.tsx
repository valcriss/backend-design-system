import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Search } from './search';
import type { SearchProps } from './search';
import contract from './search.contract.json';

const meta = {
  title: 'Forms/Search',
  component: Search,
  tags: ['autodocs'],
  args: {
    label: "Search requests",
    name: "query",
    description: "",
    isDisabled: false,
    value: "",
    placeholder: "Reference or subject",
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<SearchProps>();
    return <Search {...args} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


