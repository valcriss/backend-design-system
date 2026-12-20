import { useState } from 'react';
import { Sidebar } from './sidebar';
import type { SidebarGroup } from './sidebar';

const groups: SidebarGroup[] = [
  { id: 'work', label: 'Workspace', items: [{ id: 'home', label: 'Overview', href: '/', icon: 'house' }, { id: 'requests', label: 'Requests', href: '/requests', icon: 'clipboard-list' }] },
  { id: 'admin', label: 'Administration', items: [{ id: 'settings', label: 'Settings', href: '/settings', icon: 'gear' }] },
];

export function Example() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  return <Sidebar label="Main navigation" groups={groups} activeId="requests" collapse={{ isCollapsed, onToggle: () => setIsCollapsed(value => !value), expandLabel: 'Expand navigation', collapseLabel: 'Collapse navigation' }} />;
}
