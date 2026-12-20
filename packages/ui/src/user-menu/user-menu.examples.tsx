import { useState } from 'react';
import { UserMenu } from './user-menu';

export function Example() {
  const [action, setAction] = useState('');
  return <div><UserMenu name="Alex Morgan" subtitle="Administrator" label="Account menu" items={[{ id: 'profile', label: 'My profile', icon: 'user' }, { id: 'settings', label: 'Preferences', icon: 'gear' }, { id: 'logout', label: 'Sign out', icon: 'arrow-right-from-bracket', variant: 'danger' }]} onAction={setAction} /><p aria-live="polite">{action}</p></div>;
}
