import { useState } from 'react';
import { NumberInput } from './number-input';

export function Example() {
  const [value, setValue] = useState<number | null>(3);
  return <NumberInput label="Quantity" value={value} onChange={setValue} min={1} max={20} />;
}
