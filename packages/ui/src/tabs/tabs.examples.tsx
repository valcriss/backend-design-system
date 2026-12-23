import { useState } from 'react';
import { Tabs } from './tabs';

const items = [{ id: 'all', label: 'All', count: 3 }, { id: 'people', label: 'People', count: 2 }, { id: 'places', label: 'Places', count: 1 }];

export function Example() {
  const [selectedId, setSelectedId] = useState('all');
  return <Tabs label="Kinds" items={items} selectedId={selectedId} onSelectionChange={setSelectedId}>
    Records of the kind: {selectedId}
  </Tabs>;
}
