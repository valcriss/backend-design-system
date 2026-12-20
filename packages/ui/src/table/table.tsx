import type { ReactNode } from 'react';
import styles from './table.module.css';

export interface TableProps {
  label: string;
  columns: TableColumn[];
  rows: TableRow[];
  state?: 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
  messages: TableMessages;
  stateAction?: ReactNode;
}

export interface TableColumn { id: string; label: string; isRowHeader?: boolean; }
export interface TableRow { id: string; cells: Record<string, ReactNode>; }
export interface TableMessages { loading: string; empty: string; error: string; forbidden: string; }
export function Table({ label, columns, rows, state = 'ready', messages, stateAction }: TableProps) {
  const actual = state === 'ready' && rows.length === 0 ? 'empty' : state;
  return <div className={styles['wrapper']} aria-busy={actual === 'loading'}>
    {actual === 'ready' ? <div className={styles['scroll']}><table className={styles['table']} aria-label={label}><thead><tr>{columns.map(column => <th key={column.id} scope="col">{column.label}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.id}>{columns.map(column => column.isRowHeader ? <th key={column.id} scope="row">{row.cells[column.id]}</th> : <td key={column.id}>{row.cells[column.id]}</td>)}</tr>)}</tbody></table></div> : <div className={styles['state']}><div role={actual === 'error' ? 'alert' : 'status'}>{messages[actual]}</div>{(actual === 'error' || actual === 'empty') && stateAction}</div>}
  </div>;
}
