import { useId } from 'react';
import styles from './slider.module.css';

export interface SliderProps {
  label: string;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  /** Text shown and announced instead of the raw number, for a scale of steps. */
  formatValue?: (value: number) => string;
}

export function Slider({ label, name, description, error, isDisabled, isRequired, value, onChange, min, max, step = 1, variant = 'primary', formatValue }: SliderProps) {
  const id = useId();
  return <div className={styles['field']} data-variant={variant}><div className={styles['header']}><label className={styles['label']} htmlFor={id}>{label}</label><output htmlFor={id}>{formatValue ? formatValue(value) : value}</output></div><input id={id} type="range" className={styles['control']} name={name} min={min} max={max} step={step} value={value} aria-valuetext={formatValue?.(value)} disabled={isDisabled} required={isRequired} aria-invalid={Boolean(error)} aria-describedby={[description && id + '-description', error && id + '-error'].filter(Boolean).join(' ') || undefined} onChange={event => onChange(event.currentTarget.valueAsNumber)} />{description && <span id={id + '-description'} className={styles['description']}>{description}</span>}{error && <span id={id + '-error'} className={styles['error']} role="alert">{error}</span>}</div>;
}
