import { Button as AriaButton } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './tags.module.css';

export interface TagsProps {
  label: string;
  items: TagItem[];
  onRemove?: (id: string) => void;
  removeLabel: (label: string) => string;
}

export interface TagItem { id: string; label: string; variant?: 'danger' | 'warning' | 'primary' | 'secondary'; }
export function Tags({ label, items, onRemove, removeLabel }: TagsProps) {
  return <ul className={styles['list']} aria-label={label}>{items.map(item => <li key={item.id} className={[styles['tag'], styles[item.variant ?? 'secondary']].join(' ')}><span>{item.label}</span>{onRemove && <AriaButton className={styles['remove']} aria-label={removeLabel(item.label)} onPress={() => onRemove(item.id)}><Icon name="xmark" /></AriaButton>}</li>)}</ul>;
}
