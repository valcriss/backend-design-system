import { useId } from 'react';
import styles from './number-input.module.css';

export interface NumberInputProps {
  label: string;
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function NumberInput({ label, name, description, error, isDisabled, isRequired, value, onChange, min, max, step = 1 }: NumberInputProps) {
  const id = useId();
  return <div className={styles['field']}>
    <label className={styles['label']} htmlFor={id}>{label}</label>
    <input id={id} name={name} disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined} className={styles['control']} type="number" value={value ?? ''} min={min} max={max} step={step} onChange={event => onChange(Number.isNaN(event.currentTarget.valueAsNumber) ? null : event.currentTarget.valueAsNumber)} />
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </div>;
}
