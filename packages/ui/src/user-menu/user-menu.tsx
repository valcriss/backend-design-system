import { useState } from 'react';
import { Button as AriaButton, Menu, MenuItem, MenuTrigger, Popover } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './user-menu.module.css';

export type UserMenuIcon = 'user' | 'gear' | 'circle-info' | 'arrow-right-from-bracket';

export interface UserMenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: UserMenuIcon;
  isDisabled?: boolean;
  variant?: 'secondary' | 'danger';
}

export interface UserMenuProps {
  name: string;
  subtitle?: string;
  avatarUrl?: string;
  initials?: string;
  label: string;
  items: UserMenuItem[];
  onAction?: (id: string) => void;
}

function nameInitials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => [...part][0] ?? '').join('').toLocaleUpperCase();
}

export function UserMenu({ name, subtitle, avatarUrl, initials, label, items, onAction }: UserMenuProps) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const showImage = avatarUrl && failedUrl !== avatarUrl;
  return (
    <MenuTrigger>
      <AriaButton className={styles['trigger']} aria-label={`${label} : ${name}`}>
        <span className={styles['avatar']} aria-hidden="true">
          {showImage ? <img src={avatarUrl} alt="" onError={() => setFailedUrl(avatarUrl)} /> : (initials || nameInitials(name) || <Icon name="user" />)}
        </span>
        <span className={styles['identity']}><span className={styles['name']}>{name}</span>{subtitle && <span className={styles['subtitle']}>{subtitle}</span>}</span>
        <Icon name="chevron-down" />
      </AriaButton>
      {/* React Aria measures the trigger and exposes its live border-box width on the popover. */}
      <Popover placement="bottom end" className={styles['popover']} style={{ width: 'var(--trigger-width)' }}>
        <Menu aria-label={label} className={styles['menu']} items={items} onAction={id => onAction?.(String(id))}>
          {item => <MenuItem id={item.id} href={item.href} isDisabled={item.isDisabled} textValue={item.label} className={[styles['item'], item.variant === 'danger' ? styles['danger'] : undefined].filter(Boolean).join(' ')}>{item.icon && <Icon name={item.icon} />}<span>{item.label}</span></MenuItem>}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
