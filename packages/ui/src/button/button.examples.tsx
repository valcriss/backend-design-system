// Canonical Button examples. Plain React, no Storybook dependency.
// Copy these patterns. Labels are literals here only because this is an example:
// in real screens every label comes from the i18n layer.

import { useState } from 'react';
import { Button } from './button';

/** Main action of a form or page header. One per region. */
export function PrimaryAction() {
  return (
    <Button variant="primary" type="submit">
      Save
    </Button>
  );
}

/** Form footer: one primary, other actions secondary or ghost. */
export function FormFooter() {
  return (
    <div style={{ display: 'flex', gap: 'var(--ds-space-2)' }}>
      <Button variant="primary" type="submit">
        Save
      </Button>
      <Button variant="secondary">Save as draft</Button>
      <Button variant="ghost">Cancel</Button>
    </div>
  );
}

/** Async action: use isPending, not isDisabled. */
export function AsyncAction() {
  const [pending, setPending] = useState(false);

  const run = () => {
    setPending(true);
    setTimeout(() => setPending(false), 1500);
  };

  return (
    <Button variant="primary" isPending={pending} onPress={run}>
      Export CSV
    </Button>
  );
}

/** Unavailable action. The reason must be visible nearby (helper text or tooltip). */
export function Disabled() {
  return (
    <Button variant="secondary" isDisabled>
      Refund
    </Button>
  );
}

/** Destructive action. Must open a confirmation step, never delete directly. */
export function Destructive() {
  return <Button variant="danger">Delete order</Button>;
}

/** Content that is not readable text needs an aria-label. */
export function IconOnly() {
  return (
    <Button variant="ghost" aria-label="Open actions menu">
      <span aria-hidden="true">...</span>
    </Button>
  );
}
