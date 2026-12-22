import { useState } from 'react';
import { TextArea } from './text-area';

export function Example() {
  const [value, setValue] = useState('');
  return <TextArea label="Description" value={value} onChange={setValue} description="Several lines are accepted." />;
}
