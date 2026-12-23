import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs as AriaTabs } from 'react-aria-components';
import styles from './tabs.module.css';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export interface TabsProps {
  label: string;
  items: TabItem[];
  selectedId: string;
  onSelectionChange: (id: string) => void;
  children: ReactNode;
}

/** Switches between views of the same content. The panel below shows the selected one. */
export function Tabs({ label, items, selectedId, onSelectionChange, children }: TabsProps) {
  return <AriaTabs className={styles['tabs']} selectedKey={selectedId} onSelectionChange={(key) => onSelectionChange(String(key))}>
    <TabList aria-label={label} className={styles['list']}>
      {items.map((item) => <Tab key={item.id} id={item.id} className={styles['tab']}>
        {item.label}{' '}
        {item.count !== undefined && <span className={styles['count']}>{item.count}</span>}
      </Tab>)}
    </TabList>
    <TabPanel id={selectedId} className={styles['panel']}>{children}</TabPanel>
  </AriaTabs>;
}
