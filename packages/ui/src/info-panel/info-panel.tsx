import type { ReactNode } from 'react';
import { Icon } from '../internal/icon';
import styles from './info-panel.module.css';

export interface InfoPanelProps {
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  title?: string;
  children: ReactNode;
  announce?: boolean;
}

export function InfoPanel({ variant = 'secondary', title, children, announce = false }: InfoPanelProps) {
  const icon = variant === 'danger' ? 'circle-exclamation' : variant === 'warning' ? 'triangle-exclamation' : 'circle-info';
  return <div className={[styles['panel'], styles[variant]].join(' ')} role={announce ? (variant === 'danger' ? 'alert' : 'status') : undefined}>
    <span className={styles['icon']}><Icon name={icon} /></span><div className={styles['body']}>{title && <strong>{title}</strong>}<div>{children}</div></div>
  </div>;
}
