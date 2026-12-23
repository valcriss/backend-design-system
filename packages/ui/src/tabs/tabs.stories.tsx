import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './tabs';
import { Example } from './tabs.examples';

const meta = { title: 'Navigation/Tabs', component: Tabs, tags: ['autodocs'] } satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj;

export const WithCounts: Story = { render: () => <Example />, parameters: { controls: { disable: true } } };
