import { Button as AriaButton, ComboBox, FieldError, Group, Input, Label, ListBox, ListBoxItem, Popover, Text } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './select.module.css';

export interface SelectProps {
  label: string;
  variant?: 'danger' | 'warning' | 'primary' | 'secondary';
  name?: string;
  description?: string;
  error?: string;
  isDisabled?: boolean;
  isRequired?: boolean;
  toggleLabel: string;
  emptyMessage: string;
  placeholder?: string;
  value: string | null;
  onChange: (value: string | null) => void;
  options: SelectOption[];
}

export interface SelectOption { id: string; label: string; }
export function Select({ label, name, description, error, isDisabled, isRequired, value, onChange, options, toggleLabel, emptyMessage, placeholder, variant = 'primary' }: SelectProps) {
  return <ComboBox className={styles['field']} name={name} defaultItems={options} selectedKey={value} onSelectionChange={key => onChange(key === null ? null : String(key))} allowsEmptyCollection isDisabled={isDisabled} isRequired={isRequired} isInvalid={Boolean(error)}>
    <Label className={styles['label']}>{label}</Label>
    <Group className={styles['group']}><Input className={styles['control']} placeholder={placeholder} /><AriaButton className={styles['trigger']} aria-label={toggleLabel}><Icon name="chevron-down" /></AriaButton></Group>
    {description && <Text slot="description" className={styles['description']}>{description}</Text>}
    {error && <FieldError className={styles['error']}>{error}</FieldError>}
    {/* React Aria measures the input and button group and keeps this width in sync. */}
    <Popover className={styles['popover']} style={{ width: 'var(--trigger-width)' }}><ListBox<SelectOption> className={styles['list']} data-variant={variant} renderEmptyState={() => <div className={styles['empty']}>{emptyMessage}</div>}>{(item) => <ListBoxItem id={item.id} textValue={item.label} className={styles['option']}>{item.label}</ListBoxItem>}</ListBox></Popover>
  </ComboBox>;
}
