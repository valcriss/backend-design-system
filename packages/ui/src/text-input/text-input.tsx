import { useId } from 'react';
import styles from './text-input.module.css';

export interface TextInputProps {
  label: string;
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}

export function TextInput({ label, name, description, error, isDisabled, isRequired, value, onChange, placeholder, autoComplete }: TextInputProps) {
  const id = useId();
  return <div className={styles['field']}>
    <label className={styles['label']} htmlFor={id}>{label}</label>
    <input id={id} name={name} disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined} className={styles['control']} type="text" value={value} onChange={event => onChange(event.currentTarget.value)} placeholder={placeholder} autoComplete={autoComplete} />
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </div>;
}
