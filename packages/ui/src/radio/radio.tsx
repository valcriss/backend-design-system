import { useId } from 'react';
import styles from './radio.module.css';

export interface RadioProps {
  label: string;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: string | null;
  onChange: (value: string) => void;
  options: RadioOption[];
}

export interface RadioOption { value: string; label: string; isDisabled?: boolean; }
export function Radio({ label, name, description, error, isDisabled, isRequired, value, onChange, options, variant = 'primary' }: RadioProps) {
  const id = useId();
  return <fieldset className={styles['root']} data-variant={variant} disabled={isDisabled} aria-invalid={Boolean(error)} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined}>
    <legend className={styles['legend']}>{label}</legend>
    {options.map(option => <label key={option.value} className={styles['label']}><input className={styles['input']} type="radio" name={name ?? id} value={option.value} checked={value === option.value} disabled={option.isDisabled} required={isRequired} onChange={() => onChange(option.value)} />{option.label}</label>)}
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </fieldset>;
}
