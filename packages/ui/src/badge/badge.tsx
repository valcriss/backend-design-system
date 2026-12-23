import type { ReactNode } from 'react';
import styles from './badge.module.css';

export interface BadgeProps {
  variant?: 'success' | 'danger' | 'warning' | 'primary' | 'secondary';
  isFullWidth?: boolean;
  children: ReactNode;
}

export function Badge({ variant = 'secondary', isFullWidth = false, children }: BadgeProps) {
  return <span className={[styles['badge'], styles[variant]].join(' ')} data-full-width={isFullWidth || undefined}>{children}</span>;
}
