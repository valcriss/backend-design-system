import { Icon } from '../internal/icon';
import styles from './breadcrumb.module.css';

export interface BreadcrumbProps {
  label: string;
  items: BreadcrumbItem[];
}

export interface BreadcrumbItem { label: string; href?: string; }
export function Breadcrumb({ label, items }: BreadcrumbProps) {
  return <nav className={styles['nav']} aria-label={label}><ol className={styles['list']}>{items.map((item, index) => {
    const current = index === items.length - 1;
    return <li key={index} className={styles['item']}>{index > 0 && <span className={styles['separator']}><Icon name="chevron-right" /></span>}{current ? <span aria-current="page">{item.label}</span> : item.href ? <a href={item.href} className={styles['link']}>{item.label}</a> : <span>{item.label}</span>}</li>;
  })}</ol></nav>;
}
