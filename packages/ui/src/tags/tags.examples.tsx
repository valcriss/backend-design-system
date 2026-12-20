import { useState } from 'react';
import { Tags } from './tags';

export function Example() {
  const [items, setItems] = useState([{ id: 'urgent', label: 'Urgent', variant: 'warning' as const }, { id: 'ops', label: 'Operations', variant: 'primary' as const }]);
  return <Tags label="Assigned tags" items={items} onRemove={id => setItems(current => current.filter(item => item.id !== id))} removeLabel={label => 'Remove ' + label} />;
}
