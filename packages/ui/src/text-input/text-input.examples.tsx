import { useState } from 'react';
import { TextInput } from './text-input';

export function Example() {
  const [value, setValue] = useState('');
  return <TextInput label="Name" value={value} onChange={setValue} placeholder="Jane Doe" description="Enter the full name." />;
}
