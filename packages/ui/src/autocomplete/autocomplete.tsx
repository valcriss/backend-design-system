import { Button as AriaButton, ComboBox, FieldError, Group, Input, Label, ListBox, ListBoxItem, Popover, Text } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './autocomplete.module.css';

export interface AutocompleteProps {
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
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
}

export function Autocomplete({ label, name, description, error, isDisabled, isRequired, value, onChange, suggestions, toggleLabel, emptyMessage, placeholder, variant = 'primary' }: AutocompleteProps) {
  const options = suggestions.map(text => ({ id: text, text }));
  return <ComboBox className={styles['field']} name={name} defaultItems={options} inputValue={value} onInputChange={onChange} allowsCustomValue allowsEmptyCollection isDisabled={isDisabled} isRequired={isRequired} isInvalid={Boolean(error)} onSelectionChange={key => { if (key !== null) onChange(String(key)); }}>
    <Label className={styles['label']}>{label}</Label>
    <Group className={styles['group']}><Input className={styles['control']} placeholder={placeholder} /><AriaButton className={styles['trigger']} aria-label={toggleLabel}><Icon name="chevron-down" /></AriaButton></Group>
    {description && <Text slot="description" className={styles['description']}>{description}</Text>}
    {error && <FieldError className={styles['error']}>{error}</FieldError>}
    {/* React Aria measures the input and button group and keeps this width in sync. */}
    <Popover className={styles['popover']} style={{ width: 'var(--trigger-width)' }}><ListBox<{ id: string; text: string }> className={styles['list']} data-variant={variant} renderEmptyState={() => <div className={styles['empty']}>{emptyMessage}</div>}>{(item) => <ListBoxItem id={item.id} textValue={item.text} className={styles['option']}>{item.text}</ListBoxItem>}</ListBox></Popover>
  </ComboBox>;
}
