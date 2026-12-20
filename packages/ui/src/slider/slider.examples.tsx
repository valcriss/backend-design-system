import { useState } from 'react';
import { Slider } from './slider';

export function Example() {
  const [value, setValue] = useState(50);
  return <Slider label="Threshold" value={value} onChange={setValue} min={0} max={100} step={5} />;
}
