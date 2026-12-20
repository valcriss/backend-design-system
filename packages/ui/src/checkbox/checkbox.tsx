import { useId } from 'react';
import { Checkbox as AriaCheckbox } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './checkbox.module.css';

export interface CheckboxProps {
  label: string;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  isSelected: boolean;
  onChange: (isSelected: boolean) => void;
  isIndeterminate?: boolean;
}

export function Checkbox({ label, name, description, error, isDisabled, isRequired, isSelected, onChange, isIndeterminate, variant = 'primary' }: CheckboxProps) {
  const id = useId();
  return <div className={styles['root']}><AriaCheckbox className={styles['label']} data-variant={variant} name={name} isSelected={isSelected} onChange={onChange} isDisabled={isDisabled} isRequired={isRequired} isInvalid={Boolean(error)} isIndeterminate={isIndeterminate} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined}>
    {({ isSelected: checked, isIndeterminate: mixed }) => <><span className={styles['box']} aria-hidden="true">{mixed ? '−' : checked ? <Icon name="check" /> : null}</span>{label}</>}
  </AriaCheckbox>{description && <span id={id + '-description'} className={styles['description']}>{description}</span>}{error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}</div>;
}
