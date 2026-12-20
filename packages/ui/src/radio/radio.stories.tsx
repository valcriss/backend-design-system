import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Radio } from './radio';
import type { RadioProps } from './radio';
import contract from './radio.contract.json';

const meta = {
  title: 'Forms/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "Priority",
    name: "priority",
    description: "",
    error: "",
    isDisabled: false,
    isRequired: false,
    value: "normal",
    options: [
      {
        "value": "normal",
        "label": "Normal"
      },
      {
        "value": "urgent",
        "label": "Urgent"
      },
      {
        "value": "low",
        "label": "Low",
        "isDisabled": true
      }
    ],
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<RadioProps>();
    return <Radio {...args} value={args.value || null} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


