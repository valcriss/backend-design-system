import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { MultiSelect } from './multi-select';
import type { MultiSelectProps } from './multi-select';
import contract from './multi-select.contract.json';

const meta = {
  title: 'Forms/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
  args: { label: "Teams", value: [], options: [{"id": "design", "label": "Design"}, {"id": "support", "label": "Support"}], onChange: fn() },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<MultiSelectProps>();
    return <MultiSelect {...args} onChange={value => { args.onChange(value); updateArgs({ value }); }} />;
  },
};
