// Human-facing stories. Agents never read this file: they use button.contract.json and button.examples.tsx.

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button';
import { AsyncAction, Destructive, Disabled, FormFooter, IconOnly, PrimaryAction } from './button.examples';

const meta = {
  title: 'Foundations/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save', variant: 'secondary' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
    onPress: { action: 'pressed' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ds-space-3)', alignItems: 'center' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 'var(--ds-space-3)' }}>
      {(['primary', 'secondary', 'ghost', 'danger'] as const).map((variant) => (
        <div key={variant} style={{ display: 'grid', gap: 'var(--ds-space-2)' }}>
          <Button variant={variant}>Default</Button>
          <Button variant={variant} isDisabled>
            Disabled
          </Button>
          <Button variant={variant} isPending>
            Pending
          </Button>
        </div>
      ))}
    </div>
  ),
};

// Canonical examples, shared with agents.
export const ExamplePrimaryAction: Story = { name: 'Example: primary action', render: () => <PrimaryAction /> };
export const ExampleFormFooter: Story = { name: 'Example: form footer', render: () => <FormFooter /> };
export const ExampleAsyncAction: Story = { name: 'Example: async action', render: () => <AsyncAction /> };
export const ExampleDisabled: Story = { name: 'Example: disabled', render: () => <Disabled /> };
export const ExampleDestructive: Story = { name: 'Example: destructive', render: () => <Destructive /> };
export const ExampleIconOnly: Story = { name: 'Example: icon only', render: () => <IconOnly /> };
