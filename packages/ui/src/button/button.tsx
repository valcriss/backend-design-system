import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';
import styles from './button.module.css';

/**
 * Public props of Button. This interface is the source of truth checked against
 * `button.contract.json` by the contract test: change one, change the other.
 *
 * react-aria-components is an implementation detail and is intentionally not exposed.
 */
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'warning';
  isDisabled?: boolean;
  isPending?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onPress?: () => void;
  children: ReactNode;
  'aria-label'?: string;
}

export function Button({
  variant = 'secondary',
  isDisabled,
  isPending,
  type = 'button',
  onPress,
  children,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const className = [styles['button'], styles[variant]].filter(Boolean).join(' ');

  return (
    <AriaButton
      className={className}
      type={type}
      isDisabled={isDisabled}
      isPending={isPending}
      onPress={onPress}
      aria-label={ariaLabel}
    >
      <span className={styles['label']}>{children}</span>
      {isPending ? <span className={styles['spinner']} aria-hidden="true" /> : null}
    </AriaButton>
  );
}
