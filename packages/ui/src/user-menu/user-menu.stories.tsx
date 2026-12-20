import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { UserMenu } from './user-menu';
import contract from './user-menu.contract.json';

const meta = {
  title: 'Navigation/UserMenu',
  component: UserMenu,
  tags: ['autodocs'],
  args: {
    name: "Alex Morgan",
    subtitle: "Administrator",
    avatarUrl: "",
    initials: "",
    label: "Account menu",
    items: [
      {
        "id": "profile",
        "label": "My profile",
        "icon": "user"
      },
      {
        "id": "settings",
        "label": "Preferences",
        "icon": "gear"
      },
      {
        "id": "logout",
        "label": "Sign out",
        "icon": "arrow-right-from-bracket",
        "variant": "danger"
      }
    ],
    onAction: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


