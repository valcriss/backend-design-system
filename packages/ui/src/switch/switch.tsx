import { Switch as AriaSwitch } from 'react-aria-components';
import styles from './switch.module.css';

export interface SwitchProps {
  label: string;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  isSelected: boolean;
  onChange: (isSelected: boolean) => void;
  isDisabled?: boolean;
  name?: string;
}

export function Switch({ label, isSelected, onChange, isDisabled, name, variant = 'primary' }: SwitchProps) {
  return <AriaSwitch className={styles['label']} data-variant={variant} isSelected={isSelected} onChange={onChange} isDisabled={isDisabled} name={name}><span className={styles['track']} aria-hidden="true"><span className={styles['thumb']} /></span>{label}</AriaSwitch>;
}
