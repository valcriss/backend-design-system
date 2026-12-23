import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Button } from '../button/button';
import { Icon } from '../internal/icon';
import styles from './drawer.module.css';

export interface DrawerProps {
  title: string;
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  isPinned?: boolean;
  onPinnedChange?: (isPinned: boolean) => void;
  pinLabel?: string;
  unpinLabel?: string;
  children: ReactNode;
}

/** A side panel that leaves the page usable. Pinned, it takes its own column beside the content. */
export function Drawer({ title, closeLabel, isOpen, onClose, isPinned = false, onPinnedChange, pinLabel, unpinLabel, children }: DrawerProps) {
  const id = useId();
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<Element | null>(null);
  const wasOpen = useRef(isOpen);

  // Focus moves in when the panel is opened, not when a page first shows it already open.
  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      opener.current = document.activeElement;
      panel.current?.focus();
    } else if (!isOpen && wasOpen.current && (document.activeElement === document.body || !document.activeElement)) {
      if (opener.current instanceof HTMLElement && opener.current.isConnected) opener.current.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  if (!isOpen) return null;

  const closeOnEscape = (event: KeyboardEvent) => {
    // A list or a tooltip open inside the panel takes Escape first.
    if (event.key === 'Escape' && !event.defaultPrevented && !isPinned) onClose();
  };

  return <aside ref={panel} className={styles['drawer']} data-pinned={isPinned || undefined} aria-labelledby={id} tabIndex={-1} onKeyDown={closeOnEscape}>
    <div className={styles['header']}>
      <h2 id={id} className={styles['title']}>{title}</h2>
      <div className={styles['actions']}>
        {onPinnedChange && <span className={styles['pin']}>
          <Button variant={isPinned ? 'secondary' : 'ghost'} aria-label={(isPinned ? unpinLabel : pinLabel) ?? ''} onPress={() => onPinnedChange(!isPinned)}><Icon name="thumbtack" /></Button>
        </span>}
        <Button variant="ghost" aria-label={closeLabel} onPress={onClose}><Icon name="xmark" /></Button>
      </div>
    </div>
    <div className={styles['body']}>{children}</div>
  </aside>;
}
