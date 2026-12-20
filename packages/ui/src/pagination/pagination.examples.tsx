import { useState } from 'react';
import { Pagination } from './pagination';

export function Example() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={3} onChange={setPage} label="Pagination" previousLabel="Previous page" nextLabel="Next page" pageLabel={(current, count) => `Page ${current} of ${count}`} />;
}
