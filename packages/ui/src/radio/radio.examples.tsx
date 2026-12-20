import { useState } from 'react';
import { Radio } from './radio';

export function Example() {
  const [value, setValue] = useState<string | null>('normal');
  return <Radio label="Priority" value={value} onChange={setValue} options={[{ value: 'normal', label: 'Normal' }, { value: 'urgent', label: 'Urgent' }]} />;
}
