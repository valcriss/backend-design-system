import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { FileInput } from './file-input';
import contract from './file-input.contract.json';

const meta = {
  title: 'Forms/FileInput',
  component: FileInput,
  tags: ['autodocs'],
  args: {
    label: "Attachments",
    name: "attachments",
    description: "Select PDF or image files.",
    error: "",
    isDisabled: false,
    isRequired: false,
    accept: ".pdf,.png",
    multiple: true,
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof FileInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


