// Human-facing stories. Agents never read this file: they use button.contract.json and button.examples.tsx.

import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { Button } from './button';
import { AsyncAction, Destructive, Disabled, FormFooter, IconOnly, PrimaryAction } from './button.examples';
import contract from './button.contract.json';

const meta = {
  title: 'Foundations/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save', variant: 'secondary', type: 'button', isDisabled: false, isPending: false, 'aria-label': '', onPress: fn() },
  argTypes: controlsFromContract(contract),
  render: args => <Button {...args} aria-label={args['aria-label'] || undefined} />,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ds-space-3)', alignItems: 'center' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="warning">Warning</Button>
    </div>
  ),
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, max-content)', gap: 'var(--ds-space-3)' }}>
      {(['primary', 'secondary', 'ghost', 'danger', 'warning'] as const).map((variant) => (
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
export const ExamplePrimaryAction: Story = { name: 'Example: primary action', render: () => <PrimaryAction />, parameters: { controls: { disable: true } } };
export const ExampleFormFooter: Story = { name: 'Example: form footer', render: () => <FormFooter />, parameters: { controls: { disable: true } } };
export const ExampleAsyncAction: Story = { name: 'Example: async action', render: () => <AsyncAction />, parameters: { controls: { disable: true } } };
export const ExampleDisabled: Story = { name: 'Example: disabled', render: () => <Disabled />, parameters: { controls: { disable: true } } };
export const ExampleDestructive: Story = { name: 'Example: destructive', render: () => <Destructive />, parameters: { controls: { disable: true } } };
export const ExampleIconOnly: Story = { name: 'Example: icon only', render: () => <IconOnly />, parameters: { controls: { disable: true } } };
