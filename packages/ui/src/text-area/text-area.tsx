import { useId } from 'react';
import styles from './text-area.module.css';

export interface TextAreaProps {
  label: string;
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  isCode?: boolean;
}

export function TextArea({ label, name, description, error, isDisabled, isRequired, value, onChange, placeholder, rows = 4, maxLength, isCode = false }: TextAreaProps) {
  const id = useId();
  const described = [description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined;
  return <div className={styles['field']}>
    <label className={styles['label']} htmlFor={id}>{label}</label>
    <textarea id={id} name={name} disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={described} className={[styles['control'], isCode && styles['code']].filter(Boolean).join(' ')} rows={rows} maxLength={maxLength} spellCheck={!isCode} value={value} onChange={event => onChange(event.currentTarget.value)} placeholder={placeholder} />
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </div>;
}
