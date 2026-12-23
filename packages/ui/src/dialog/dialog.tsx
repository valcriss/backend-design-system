import type { ReactNode } from 'react';
import { Dialog as AriaDialog, Heading, Modal, ModalOverlay } from 'react-aria-components';
import { Button } from '../button/button';
import { Icon } from '../internal/icon';
import styles from './dialog.module.css';

export interface DialogProps {
  title: string;
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  children: ReactNode;
}

export function Dialog({ title, closeLabel, isOpen, onClose, size = 'medium', children }: DialogProps) {
  return <ModalOverlay className={styles['overlay']} isOpen={isOpen} onOpenChange={open => { if (!open) onClose(); }}>
    <Modal className={styles['modal']}>
      <AriaDialog className={`${styles['dialog']} ${styles[size]}`}>
        <div className={styles['header']}>
          <Heading slot="title" className={styles['title']}>{title}</Heading>
          <Button variant="ghost" aria-label={closeLabel} onPress={onClose}><Icon name="xmark" /></Button>
        </div>
        <div className={styles['body']}>{children}</div>
      </AriaDialog>
    </Modal>
  </ModalOverlay>;
}
