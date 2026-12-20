
import { Table } from './table';

export function Example() {
  return <Table label="Requests" columns={[{ id: 'ref', label: 'Reference', isRowHeader: true }, { id: 'title', label: 'Subject' }]} rows={[{ id: '1', cells: { ref: 'REQ-1', title: 'Access request' } }]} messages={{ loading: 'Loading', error: 'Unable to load', empty: 'No requests', forbidden: 'Access denied' }} />;
}
