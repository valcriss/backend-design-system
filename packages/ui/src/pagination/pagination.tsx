import { Button as AriaButton } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './pagination.module.css';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: (page: number, pageCount: number) => string;
}

export function Pagination({ page, pageCount, onChange, label, previousLabel, nextLabel, pageLabel }: PaginationProps) {
  const current = pageCount > 0 ? Math.min(Math.max(1, page), pageCount) : 0;
  return <nav className={styles['nav']} aria-label={label}><span className={styles['summary']} aria-live="polite">{pageLabel(current, pageCount)}</span><div className={styles['actions']}><AriaButton className={styles['button']} aria-label={previousLabel} isDisabled={current <= 1} onPress={() => onChange(current - 1)}><Icon name="chevron-left" /></AriaButton><AriaButton className={styles['button']} aria-label={nextLabel} isDisabled={current >= pageCount} onPress={() => onChange(current + 1)}><Icon name="chevron-right" /></AriaButton></div></nav>;
}
