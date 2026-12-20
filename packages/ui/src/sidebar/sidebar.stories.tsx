import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn, useArgs } from '../../../../apps/storybook/.storybook/story-controls';
import { Sidebar } from './sidebar';
import type { SidebarProps } from './sidebar';
import contract from './sidebar.contract.json';

type SidebarStoryArgs = SidebarProps & {
  collapsible: boolean;
  isCollapsed: boolean;
  expandLabel: string;
  collapseLabel: string;
  onToggle: () => void;
};

const meta = {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  args: {
    label: 'Main navigation',
    groups: [
      { id: 'work', label: 'Workspace', items: [{ id: 'home', label: 'Overview', href: '#home', icon: 'house' }, { id: 'requests', label: 'Requests', href: '#requests', icon: 'clipboard-list' }] },
      { id: 'admin', label: 'Administration', items: [{ id: 'settings', label: 'Settings', href: '#settings', icon: 'gear' }] },
    ],
    activeId: 'requests',
    collapsible: true,
    isCollapsed: false,
    expandLabel: 'Expand navigation',
    collapseLabel: 'Collapse navigation',
    onToggle: fn(),
  },
  argTypes: {
    ...controlsFromContract(contract),
    collapse: { control: false, description: 'Configured through the dedicated collapse controls below.' },
    collapsible: { control: 'boolean', description: 'Show the collapse button.' },
    isCollapsed: { control: 'boolean', description: 'Current collapsed state.' },
    expandLabel: { control: 'text', description: 'Collapse configuration: expand button accessible label.' },
    collapseLabel: { control: 'text', description: 'Collapse configuration: collapse button accessible label.' },
    onToggle: { control: false },
  },
  render: function Render(args: SidebarStoryArgs) {
    const [, updateArgs] = useArgs<SidebarStoryArgs>();
    return <Sidebar label={args.label} groups={args.groups} activeId={args.activeId} collapse={args.collapsible ? {
      isCollapsed: args.isCollapsed,
      expandLabel: args.expandLabel,
      collapseLabel: args.collapseLabel,
      onToggle: () => { args.onToggle(); updateArgs({ isCollapsed: !args.isCollapsed }); },
    } : undefined} />;
  },
} satisfies Meta<SidebarStoryArgs>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
