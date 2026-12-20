import { useState } from 'react';
import { Checkbox } from './checkbox';

export function Example() {
  const [value, setValue] = useState(false);
  return <Checkbox label="Include archived requests" isSelected={value} onChange={setValue} />;
}
