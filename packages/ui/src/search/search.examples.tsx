import { useState } from 'react';
import { Search } from './search';

export function Example() {
  const [query, setQuery] = useState('');
  return <Search label="Search requests" value={query} onChange={setQuery} placeholder="Reference or subject" />;
}
