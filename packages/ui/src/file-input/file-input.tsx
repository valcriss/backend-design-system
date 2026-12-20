import { useId } from 'react';
import { Icon } from '../internal/icon';
import styles from './file-input.module.css';

export interface FileInputProps {
  label: string;
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
}

export function FileInput({ label, name, description, error, isDisabled, isRequired, onChange, accept, multiple }: FileInputProps) {
  const id = useId();
  return <div className={styles['field']}>
    <label className={styles['label']} htmlFor={id}>{label}</label>
    <div className={styles['file']}><Icon name="paperclip" /><input id={id} name={name} disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined} className={styles['control']} type="file" accept={accept} multiple={multiple} onChange={event => onChange(Array.from(event.currentTarget.files ?? []))} /></div>
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
    {error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}
  </div>;
}
