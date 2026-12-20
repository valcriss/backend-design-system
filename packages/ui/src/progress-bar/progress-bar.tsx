import { ProgressBar as AriaProgressBar } from 'react-aria-components';
import styles from './progress-bar.module.css';

export interface ProgressBarProps {
  label: string;
  value?: number;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  isIndeterminate?: boolean;
  showLabel?: boolean;
  showValue?: boolean;
}

export function ProgressBar({ label, value = 0, variant = 'primary', isIndeterminate = false, showLabel = true, showValue = true }: ProgressBarProps) {
  const progress = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return <AriaProgressBar aria-label={label} value={progress} minValue={0} maxValue={100} isIndeterminate={isIndeterminate} className={[styles['root'], styles[variant], isIndeterminate ? styles['indeterminate'] : undefined].filter(Boolean).join(' ')}>
    {({ percentage, valueText }) => <>
      {(showLabel || (showValue && !isIndeterminate)) && <div className={styles['header']} aria-hidden="true">
        {showLabel && <span className={styles['label']}>{label}</span>}
        {showValue && !isIndeterminate && <span className={styles['value']}>{valueText}</span>}
      </div>}
      <div className={styles['track']} aria-hidden="true">
        <div className={styles['fill']} style={isIndeterminate ? undefined : { width: `${percentage ?? 0}%` }} />
      </div>
    </>}
  </AriaProgressBar>;
}
