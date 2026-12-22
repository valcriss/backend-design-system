import { useState } from 'react';
import { MultiSelect } from './multi-select';

export function Example() {
  const [value, setValue] = useState<string[]>([]);
  return <MultiSelect label="Teams" value={value} onChange={setValue} options={[{ id: 'design', label: 'Design' }, { id: 'support', label: 'Support' }]} />;
}
