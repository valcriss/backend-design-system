import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Button } from '../button/button';
import { Dialog } from './dialog';
import type { DialogProps } from './dialog';
import { Example } from './dialog.examples';
import contract from './dialog.contract.json';

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: { title: 'Edit record', closeLabel: 'Close', isOpen: false, size: 'medium', children: 'Dialog content', onClose: fn() },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<DialogProps>();
    return <><Button onPress={() => updateArgs({ isOpen: true })}>Open dialog</Button><Dialog {...args} onClose={() => { args.onClose(); updateArgs({ isOpen: false }); }} /></>;
  },
};
export const FormExample: Story = { render: () => <Example />, parameters: { controls: { disable: true } } };
