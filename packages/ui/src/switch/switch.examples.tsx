import { useState } from 'react';
import { Switch } from './switch';

export function Example() {
  const [value, setValue] = useState(false);
  return <Switch label="Notifications" isSelected={value} onChange={setValue} />;
}
