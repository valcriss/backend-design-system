import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Tags } from './tags';
import type { TagsProps } from './tags';
import contract from './tags.contract.json';

type TagsStoryArgs = TagsProps & { removable: boolean };

const meta = {
  title: 'Display/Tags',
  component: Tags,
  tags: ['autodocs'],
  args: {
    label: 'Assigned tags',
    items: [{ id: 'urgent', label: 'Urgent', variant: 'warning' }, { id: 'ops', label: 'Operations', variant: 'primary' }],
    removable: true,
    onRemove: fn(),
    removeLabel: (label: string) => 'Remove ' + label,
  },
  argTypes: { ...controlsFromContract(contract), removable: { control: 'boolean', description: 'Enable the removal action on each tag.' } },
  render: function Render(args: TagsStoryArgs) {
    const [, updateArgs] = useArgs<TagsStoryArgs>();
    return <Tags label={args.label} items={args.items} removeLabel={args.removeLabel} onRemove={args.removable ? id => {
      args.onRemove?.(id);
      updateArgs({ items: args.items.filter(item => item.id !== id) });
    } : undefined} />;
  },
} satisfies Meta<TagsStoryArgs>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};

export const Variants = { render: () => <Tags label="Categories" removeLabel={label => 'Remove ' + label} items={[
  { id: '1', label: 'Blocked', variant: 'danger' },
  { id: '2', label: 'Review', variant: 'warning' },
  { id: '3', label: 'Operations', variant: 'primary' },
  { id: '4', label: 'Archived', variant: 'secondary' },
]} />, parameters: { controls: { disable: true } } } satisfies StoryObj;
