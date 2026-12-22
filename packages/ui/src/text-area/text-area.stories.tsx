import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { TextArea } from './text-area';
import type { TextAreaProps } from './text-area';
import contract from './text-area.contract.json';

const meta = {
  title: 'Forms/TextArea',
  component: TextArea,
  tags: ['autodocs'],
  args: { label: "Description", value: "", rows: 4, onChange: fn() },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<TextAreaProps>();
    return <TextArea {...args} onChange={value => { args.onChange(value); updateArgs({ value }); }} />;
  },
};
