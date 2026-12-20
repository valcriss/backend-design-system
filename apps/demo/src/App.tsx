import { useEffect, useRef, useState } from 'react';
import { Badge, Breadcrumb, Button, Card, Dialog, InfoPanel, Pagination, ProgressBar, Search, Select, Sidebar, Switch, Table, Tags, UserMenu } from '@valcriss/backoffice-ds-ui';
import type { SidebarGroup, UserMenuItem } from '@valcriss/backoffice-ds-ui';
import { initialRequests } from './data';
import type { Request, RequestStatus } from './data';
import { RequestForm } from './RequestForm';
import { t } from './i18n';

type Scenario = 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
type Density = 'compact' | 'default' | 'comfortable';
type Editor = { mode: 'create' } | { mode: 'edit'; id: string };
const densities: Density[] = ['compact', 'default', 'comfortable'];
const scenarios: Scenario[] = ['ready', 'loading', 'empty', 'error', 'forbidden'];
const statusVariants = { pending: 'warning', review: 'primary', approved: 'secondary' } as const;
const formatDate = (date: string) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC' }).format(new Date(date));
const pageSize = 3;
const columns = [{ id: 'reference', label: t.reference, isRowHeader: true }, { id: 'subject', label: t.subject }, { id: 'team', label: t.team }, { id: 'date', label: t.date }, { id: 'status', label: t.status }, { id: 'progress', label: t.progress }, { id: 'actions', label: t.actions }];
const statusOptions = [{ id: 'all', label: t.all }, ...(['pending', 'review', 'approved'] as RequestStatus[]).map(status => ({ id: status, label: t[status] }))];
const navigationGroups: SidebarGroup[] = [
  { id: 'operations', label: t.operations, items: [{ id: 'overview', label: t.overview, href: '#overview', icon: 'chart-column' }, { id: 'requests', label: t.title, href: '#requests', icon: 'clipboard-list' }] },
  { id: 'administration', label: t.administration, items: [{ id: 'scenarios', label: t.scenarios, href: '#scenarios', icon: 'gear' }] },
];
const accountItems: UserMenuItem[] = [{ id: 'profile', label: t.profile, icon: 'user' }, { id: 'preferences', label: t.preferences, icon: 'gear' }];
const currentNavigation = () => {
  const hash = window.location.hash.slice(1);
  return navigationGroups.some(group => group.items.some(item => item.id === hash)) ? hash : 'overview';
};

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [density, setDensity] = useState<Density>('default');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState(currentNavigation);
  const [accountPanel, setAccountPanel] = useState<'profile' | 'preferences' | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [requests, setRequests] = useState(initialRequests);
  const [scenario, setScenario] = useState<Scenario>('ready');
  const [selectedId, setSelectedId] = useState<string>();
  const [confirming, setConfirming] = useState(false);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorSession, setEditorSession] = useState(0);
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>('all');
  const [page, setPage] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const nextId = useRef(1049);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.density = density;
  }, [theme, density]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const updateNavigation = () => setActiveNav(currentNavigation());
    window.addEventListener('hashchange', updateNavigation);
    return () => window.removeEventListener('hashchange', updateNavigation);
  }, []);

  const clearFilters = () => { setQuery(''); setStatusFilter('all'); setPage(1); };
  const openEditor = (next: Editor) => { setEditor(next); setEditorSession(session => session + 1); setEditorOpen(true); };
  // Keep the last dialog content intact during the exit animation; each opening starts a fresh draft.
  const closeEditor = () => setEditorOpen(false);
  const showScenario = (next: Scenario) => {
    clearTimeout(timer.current);
    setScenario(next);
    setSelectedId(undefined);
    setConfirming(false);
    closeEditor();
    setNotice('');
    clearFilters();
  };
  const refresh = () => {
    showScenario('loading');
    timer.current = setTimeout(() => setScenario('ready'), 800);
  };
  const selected = requests.find(request => request.id === selectedId);
  const editedRequest = editor?.mode === 'edit' ? requests.find(request => request.id === editor.id) : undefined;
  const filtered = requests.filter(request => (!statusFilter || statusFilter === 'all' || request.status === statusFilter) && (request.id + ' ' + request.subject + ' ' + request.team).toLocaleLowerCase('fr-FR').includes(query.toLocaleLowerCase('fr-FR').trim()));
  const visibleState = scenario === 'ready' && !filtered.length ? 'empty' : scenario;
  const pageCount = Math.ceil(filtered.length / pageSize);
  const currentPage = Math.max(1, Math.min(page, pageCount));
  const openDetails = (request: Request) => {
    setSelectedId(request.id);
    setConfirming(false);
    closeEditor();
    setNotice('');
  };
  const closeDetails = () => { setSelectedId(undefined); setConfirming(false); };

  return <>
    <header className="topbar" id="home">
      <div><strong>{t.brand}</strong><div className="muted">{t.demo}</div></div>
      <div className="toolbar">
        <UserMenu name={t.accountName} subtitle={t.accountRole} label={t.accountMenu} items={accountItems} onAction={id => {
          if (id === 'profile' || id === 'preferences') { setAccountPanel(id); setAccountOpen(true); }
        }} />
      </div>
    </header>
    <div className="app-shell">
    <Sidebar label={t.navigation} groups={navigationGroups} activeId={activeNav} collapse={{ isCollapsed: sidebarCollapsed, onToggle: () => setSidebarCollapsed(value => !value), expandLabel: t.expandNavigation, collapseLabel: t.collapseNavigation }} />
    <main id="overview">
      <Breadcrumb label={t.breadcrumb} items={[{ label: t.home, href: '#home' }, { label: t.title }]} />
      <section className="page-heading">
        <div><h1>{t.title}</h1><p className="muted">{t.subtitle}</p></div>
        <div className="toolbar">
          <Button isPending={scenario === 'loading'} isDisabled={scenario === 'forbidden'} onPress={refresh}>{t.refresh}</Button>
          <Button variant="primary" isDisabled={scenario !== 'ready' && scenario !== 'empty'} onPress={() => openEditor({ mode: 'create' })}>{t.create}</Button>
        </div>
      </section>
      {(scenario === 'ready' || scenario === 'empty') && <div className="metrics">
        <Card title={t.total}><strong className="metric-number">{scenario === 'empty' ? 0 : requests.length}</strong></Card>
        <Card title={t.pending} variant="warning"><strong className="metric-number">{scenario === 'empty' ? 0 : requests.filter(r => r.status === 'pending').length}</strong></Card>
        <Card title={t.review} variant="primary"><strong className="metric-number">{scenario === 'empty' ? 0 : requests.filter(r => r.status === 'review').length}</strong></Card>
      </div>}
      <section id="requests" aria-labelledby="list-title" className="section-stack">
        <h2 id="list-title">{t.list}</h2>
        {(scenario === 'ready' || scenario === 'empty') && <Card><div className="filters">
          <Search label={t.search} value={query} onChange={value => { setQuery(value); setPage(1); closeDetails(); }} placeholder={t.searchHint} />
          <Select label={t.filterStatus} options={statusOptions} value={statusFilter} onChange={value => { setStatusFilter(value); setPage(1); closeDetails(); }} toggleLabel={t.showOptions} emptyMessage={t.noMatch} />
          <Button variant="ghost" onPress={clearFilters}>{t.clearFilters}</Button>
        </div></Card>}
        <Table label={t.list} columns={columns} state={visibleState} messages={{ loading: t.loadingText, empty: scenario === 'ready' && requests.length ? t.noResults : t.emptyText, error: t.errorText, forbidden: t.forbiddenText }}
          stateAction={visibleState === 'error' ? <Button onPress={refresh}>{t.retry}</Button> : scenario === 'ready' && requests.length ? <Button onPress={clearFilters}>{t.clearFilters}</Button> : undefined}
          rows={filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize).map(request => ({ id: request.id, cells: {
            reference: request.id, subject: request.subject, team: request.team, date: formatDate(request.date), status: <Badge variant={statusVariants[request.status]} isFullWidth>{t[request.status]}</Badge>, progress: request.progress === undefined ? t.progressUnknown : <div className="progress-cell"><ProgressBar label={t.progressOf(request.id)} value={request.progress} showLabel={false} /></div>, actions: <div className="toolbar"><Button variant="ghost" onPress={() => openDetails(request)} aria-label={t.details + ' ' + request.id}>{t.details}</Button><Button variant="ghost" onPress={() => openEditor({ mode: 'edit', id: request.id })} aria-label={t.edit + ' ' + request.id}>{t.edit}</Button></div>,
          } }))} />
        {visibleState === 'ready' && <Pagination label={t.pagination} page={currentPage} pageCount={pageCount} onChange={value => { setPage(value); closeDetails(); }} previousLabel={t.previous} nextLabel={t.next} pageLabel={t.page} />}
      </section>
      {notice && <InfoPanel variant="primary" announce>{notice}</InfoPanel>}
      {visibleState === 'ready' && selected && <section aria-labelledby="detail-title"><Card>
        <div className="form"><div className="page-heading"><div><p className="muted">{selected.id}</p><h2 id="detail-title">{selected.subject}</h2></div><Button variant="ghost" onPress={closeDetails}>{t.close}</Button></div>
          <p>{selected.description}</p>
          <dl className="detail-fields"><div><dt>{t.team}</dt><dd>{selected.team}</dd></div><div><dt>{t.status}</dt><dd><Badge variant={statusVariants[selected.status]}>{t[selected.status]}</Badge></dd></div><div><dt>{t.date}</dt><dd>{formatDate(selected.date)}</dd></div>{selected.priority && <div><dt>{t.priority}</dt><dd><Badge variant={selected.priority === 'urgent' ? 'danger' : 'secondary'}>{selected.priority === 'urgent' ? t.urgent : t.normal}</Badge></dd></div>}{selected.effort !== undefined && <div><dt>{t.effort}</dt><dd>{selected.effort}</dd></div>}</dl>
          {selected.progress !== undefined && <ProgressBar label={t.progress} value={selected.progress} />}
          {selected.tags && <Tags label={t.tags} items={selected.tags.map(label => ({ id: label, label }))} removeLabel={t.removeTag} />}
          {!!selected.attachments?.length && <div><strong>{t.attachments}</strong><ul>{selected.attachments.map((file, index) => <li key={index}>{file}</li>)}</ul></div>}
          {confirming ? <InfoPanel variant="danger" title={t.confirm}><div className="form"><p>{t.confirmText}</p><div className="toolbar"><Button variant="danger" onPress={() => { setRequests(current => current.filter(r => r.id !== selected.id)); closeDetails(); setNotice(t.removed); }}>{t.confirm}</Button><Button variant="ghost" onPress={() => setConfirming(false)}>{t.cancel}</Button></div></div></InfoPanel> : <>
            <div className="toolbar"><Button variant="primary" isDisabled={selected.status === 'approved'} onPress={() => { setRequests(current => current.map(r => r.id === selected.id ? { ...r, status: 'approved' } : r)); setNotice(t.saved); }}>{t.approve}</Button><Button onPress={() => openEditor({ mode: 'edit', id: selected.id })}>{t.edit}</Button><Button variant="danger" onPress={() => setConfirming(true)}>{t.remove}</Button></div>
            {selected.status === 'approved' && <InfoPanel>{t.alreadyApproved}</InfoPanel>}
          </>}
        </div>
      </Card></section>}
      <section id="scenarios"><Card title={t.scenarios}><div className="form"><p className="muted" aria-live="polite">{t.status} : {t[visibleState]}</p><div className="toolbar">{scenarios.map(state => <Button key={state} onPress={() => showScenario(state)}>{t[state]}</Button>)}<Button variant="ghost" onPress={() => { setRequests(initialRequests); showScenario('ready'); }}>{t.reset}</Button></div></div></Card></section>
    </main>
    </div>
    <Dialog isOpen={accountOpen} title={accountPanel === 'profile' ? t.profile : t.preferences} closeLabel={t.close} onClose={() => setAccountOpen(false)}>
      <div className="form">
        {accountPanel === 'profile' ? <>
          <InfoPanel variant="secondary">{t.demoAccount}</InfoPanel>
          <dl className="detail-fields"><div><dt>{t.userName}</dt><dd>{t.accountName}</dd></div><div><dt>{t.userRole}</dt><dd>{t.accountRole}</dd></div></dl>
        </> : <div className="account-settings">
          <div className="account-setting"><Switch label={t.themeSwitch} isSelected={theme === 'dark'} onChange={value => setTheme(value ? 'dark' : 'light')} /></div>
          <div className="account-setting preference"><span>{t.density} : <strong>{t[density]}</strong></span><Button onPress={() => setDensity(densities[(densities.indexOf(density) + 1) % densities.length]!)} aria-label={t.change + ' : ' + t.density}>{t.change}</Button></div>
          <div className="account-setting"><Switch label={t.maintenanceMode} variant="danger" isSelected={maintenanceMode} onChange={setMaintenanceMode} /></div>
        </div>}
        <div className="dialog-actions"><Button onPress={() => setAccountOpen(false)}>{t.close}</Button></div>
      </div>
    </Dialog>
    <Dialog isOpen={editorOpen} title={editor?.mode === 'edit' ? t.editTitle : t.createTitle} closeLabel={t.close} onClose={closeEditor} size="large">
      {editor && <RequestForm key={editorSession} initialRequest={editedRequest} onCancel={closeEditor} onSave={request => {
        if (!editorOpen) return;
        if (editor.mode === 'edit') {
          setRequests(current => current.map(r => r.id === editor.id ? { ...r, ...request } : r));
          closeEditor(); setNotice(t.updated);
        } else {
          const id = 'DEM-' + nextId.current++;
          setRequests(current => [{ ...request, id, date: new Date().toISOString().slice(0, 10), status: 'pending' }, ...current]);
          showScenario('ready'); setNotice(t.created);
        }
      }} />}
    </Dialog>
  </>;
}
