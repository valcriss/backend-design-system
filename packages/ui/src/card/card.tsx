import type { ReactNode } from 'react';
import styles from './card.module.css';

export interface CardProps {
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Card({ variant = 'secondary', title, children, footer }: CardProps) {
  return <div className={[styles['card'], styles[variant]].join(' ')}>{title && <div className={styles['heading']}>{title}</div>}<div className={styles['body']}>{children}</div>{footer && <div className={styles['footer']}>{footer}</div>}</div>;
}
