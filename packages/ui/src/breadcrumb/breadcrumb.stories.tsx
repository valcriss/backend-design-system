import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract } from '../../../../apps/storybook/.storybook/story-controls';
import { Breadcrumb } from './breadcrumb';
import contract from './breadcrumb.contract.json';

const meta = {
  title: 'Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  args: {
    label: "Breadcrumb",
    items: [
      {
        "label": "Home",
        "href": "#home"
      },
      {
        "label": "Requests",
        "href": "#requests"
      },
      {
        "label": "Details"
      }
    ],
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


