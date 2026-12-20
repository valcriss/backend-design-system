import { useState } from 'react';
import { Autocomplete } from './autocomplete';

export function Example() {
  const [value, setValue] = useState('');
  return <Autocomplete label="City" value={value} onChange={setValue} suggestions={['Paris', 'Lyon', 'Nantes']} toggleLabel="Show cities" emptyMessage="No matches" />;
}
