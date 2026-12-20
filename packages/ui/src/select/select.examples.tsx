import { useState } from 'react';
import { Select } from './select';

export function Example() {
  const [value, setValue] = useState<string | null>(null);
  return <Select label="Team" value={value} onChange={setValue} options={[{ id: 'ops', label: 'Operations' }, { id: 'product', label: 'Product' }]} toggleLabel="Show teams" emptyMessage="No teams" />;
}
