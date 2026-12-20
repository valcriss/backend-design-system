import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Pagination } from './pagination';
import type { PaginationProps } from './pagination';
import contract from './pagination.contract.json';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: {
    label: "Pagination",
    page: 1,
    pageCount: 5,
    previousLabel: "Previous page",
    nextLabel: "Next page",
    onChange: fn(),
    pageLabel: (page: number, count: number) => `Page ${page} of ${count}`,
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<PaginationProps>();
    return <Pagination {...args} onChange={value => { args.onChange(value); updateArgs({ page: value }); }} />;
  },
};


