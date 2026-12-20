import { Button as AriaButton } from 'react-aria-components';
import { Icon } from '../internal/icon';
import styles from './sidebar.module.css';

export type SidebarIcon = 'house' | 'chart-column' | 'clipboard-list' | 'gear' | 'user' | 'circle-info';

export interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: SidebarIcon;
}

export interface SidebarGroup {
  id: string;
  label?: string;
  items: SidebarItem[];
}

export interface SidebarCollapse {
  isCollapsed: boolean;
  onToggle: () => void;
  expandLabel: string;
  collapseLabel: string;
}

export interface SidebarProps {
  label: string;
  groups: SidebarGroup[];
  activeId?: string;
  collapse?: SidebarCollapse;
}

export function Sidebar({ label, groups, activeId, collapse }: SidebarProps) {
  const isCollapsed = collapse?.isCollapsed ?? false;
  return (
    <aside className={styles['sidebar']} data-collapsed={isCollapsed || undefined}>
      <div className={styles['header']}>
        {!isCollapsed && <span className={styles['title']}>{label}</span>}
        {collapse && (
          <AriaButton className={styles['toggle']} onPress={collapse.onToggle} aria-expanded={!isCollapsed} aria-label={isCollapsed ? collapse.expandLabel : collapse.collapseLabel}>
            <Icon name={isCollapsed ? 'bars' : 'chevron-left'} />
          </AriaButton>
        )}
      </div>
      <nav aria-label={label} className={styles['nav']}>
        {groups.map(group => (
          <div className={styles['group']} key={group.id}>
            {group.label && !isCollapsed && <span className={styles['group-label']}>{group.label}</span>}
            <ul className={styles['list']} aria-label={group.label}>
              {group.items.map(item => (
                <li key={item.id}>
                  <a className={styles['link']} href={item.href} aria-current={item.id === activeId ? (item.href.startsWith('#') ? 'location' : 'page') : undefined} aria-label={isCollapsed ? item.label : undefined} title={isCollapsed ? item.label : undefined}>
                    <span className={styles['icon']}><Icon name={item.icon} /></span>
                    {!isCollapsed && <span className={styles['link-label']}>{item.label}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
