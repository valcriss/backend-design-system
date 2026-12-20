import { useId } from 'react';
import { Icon } from '../internal/icon';
import styles from './search.module.css';

export interface SearchProps {
  label: string;
  name?: string;
  description?: string;
  isDisabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function Search({ label, name, description, isDisabled, value, onChange, placeholder }: SearchProps) {
  const id = useId();
  return <div className={styles['field']}><label className={styles['label']} htmlFor={id}>{label}</label>
    <div className={styles['search']}><Icon name="magnifying-glass" /><input id={id} type="search" name={name} value={value} disabled={isDisabled} placeholder={placeholder} aria-describedby={description ? id + '-description' : undefined} onChange={event => onChange(event.currentTarget.value)} className={styles['control']} /></div>
    {description && <span id={id + '-description'} className={styles['description']}>{description}</span>}
  </div>;
}
