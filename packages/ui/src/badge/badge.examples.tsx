
import { Badge } from './badge';
import { Table } from '../table/table';

export function Example() {
  return <div style={{ display: 'flex', gap: 'var(--ds-space-2)' }}><Badge variant="success">Approved</Badge><Badge variant="danger">Rejected</Badge><Badge variant="warning">Pending</Badge><Badge variant="primary">Active</Badge><Badge>Archived</Badge></div>;
}

export function ColumnExample() {
  return <Table label="Requests" columns={[{ id: 'ref', label: 'Reference', isRowHeader: true }, { id: 'status', label: 'Status' }]} rows={[
    { id: '1', cells: { ref: 'REQ-1', status: <Badge variant="primary" isFullWidth>Active</Badge> } },
    { id: '2', cells: { ref: 'REQ-2', status: <Badge variant="warning" isFullWidth>Pending review</Badge> } },
    { id: '3', cells: { ref: 'REQ-3', status: <Badge variant="danger" isFullWidth>Rejected</Badge> } },
    { id: '4', cells: { ref: 'REQ-4', status: <Badge variant="secondary" isFullWidth>Archived</Badge> } },
  ]} messages={{ loading: 'Loading', error: 'Unable to load', empty: 'No requests', forbidden: 'Access denied' }} />;
}
