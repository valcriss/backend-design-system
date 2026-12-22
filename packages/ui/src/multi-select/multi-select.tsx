import { useId } from 'react';
import type { SelectOption } from '../select/select';
import styles from './multi-select.module.css';

export interface MultiSelectProps {
  label: string;
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: string[];
  onChange: (value: string[]) => void;
  options: SelectOption[];
}

export function MultiSelect({ label, name, description, error, isDisabled, isRequired, value, onChange, options }: MultiSelectProps) {
  const id = useId();
  const described = [description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined;
  return <div className={styles['field']}>
    <label className={styles['label']} htmlFor={id}>{label}</label>
    <select id={id} name={name} multiple disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={described} className={styles['control']} value={value} onChange={event => onChange([...event.currentTarget.selectedOptions].map(option => option.value))}>
      {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
    </select>
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </div>;
}
