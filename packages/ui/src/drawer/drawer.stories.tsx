import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Button } from '../button/button';
import { Drawer } from './drawer';
import type { DrawerProps } from './drawer';
import { Example } from './drawer.examples';
import contract from './drawer.contract.json';

const meta = {
  title: 'Overlays/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: {
    title: 'Preview', closeLabel: 'Close', isOpen: false, isPinned: false, pinLabel: 'Pin the panel', unpinLabel: 'Unpin the panel',
    children: 'Panel content', onClose: fn(), onPinnedChange: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<DrawerProps>();
    return <>
      <Button onPress={() => updateArgs({ isOpen: true })}>Open drawer</Button>
      <Drawer {...args} onClose={() => { args.onClose(); updateArgs({ isOpen: false }); }} onPinnedChange={(isPinned) => updateArgs({ isPinned })} />
    </>;
  },
};
export const PinnableExample: Story = { render: () => <Example />, parameters: { controls: { disable: true } } };
