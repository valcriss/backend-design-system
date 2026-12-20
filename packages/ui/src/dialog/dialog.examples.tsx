import { useState } from 'react';
import { Button } from '../button/button';
import { TextInput } from '../text-input/text-input';
import { Dialog } from './dialog';

export function Example() {
  const [isOpen, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');
  const cancel = () => setOpen(false);
  return <>
    <Button variant="primary" onPress={() => { setName(''); setOpen(true); }}>New record</Button>
    {savedName && <p>Created: {savedName}</p>}
    <Dialog title="Create record" closeLabel="Close" isOpen={isOpen} onClose={cancel}>
      <form style={{ display: 'grid', gap: 'var(--ds-space-4)' }} onSubmit={event => { event.preventDefault(); if (name.trim()) { setSavedName(name.trim()); cancel(); } }}>
        <TextInput label="Name" value={name} onChange={setName} isRequired />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--ds-space-2)' }}>
          <Button onPress={cancel}>Cancel</Button>
          <Button variant="primary" type="submit">Save</Button>
        </div>
      </form>
    </Dialog>
  </>;
}
