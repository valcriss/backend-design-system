import { useState } from 'react';
import { Button } from '../button/button';
import { Drawer } from './drawer';

export function Example() {
  const [isOpen, setOpen] = useState(false);
  const [isPinned, setPinned] = useState(false);
  return <div style={{ display: 'flex' }}>
    <main style={{ flex: 1 }}>
      <Button onPress={() => setOpen(true)}>Preview</Button>
    </main>
    <Drawer title="Preview" closeLabel="Close" isOpen={isOpen} onClose={() => setOpen(false)}
      isPinned={isPinned} onPinnedChange={setPinned} pinLabel="Pin the panel" unpinLabel="Unpin the panel">
      The record as the reader sees it.
    </Drawer>
  </div>;
}
