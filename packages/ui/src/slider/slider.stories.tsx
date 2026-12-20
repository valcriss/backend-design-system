import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Slider } from './slider';
import type { SliderProps } from './slider';
import contract from './slider.contract.json';

const meta = {
  title: 'Forms/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    label: "Threshold",
    name: "threshold",
    description: "",
    error: "",
    isDisabled: false,
    isRequired: false,
    value: 50,
    min: 0,
    max: 100,
    step: 5,
    onChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<SliderProps>();
    return <Slider {...args} onChange={value => { args.onChange(value); updateArgs({ value: value }); }} />;
  },
};


