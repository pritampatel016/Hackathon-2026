import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

function RegulatoryChangeTable({ title, changes, onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const [priority, setPriority] = useState('all');
  const rows = useMemo(() => changes.filter((change) => (priority === 'all' || change.priority === priority) && `${change.regulator} ${change.title}`.toLowerCase().includes(query.toLowerCase())), [changes, priority, query]);
  const formatDueDate = (date) => date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(date)) : 'Not set';
  return <div className="regulatory-overlay table-overlay" role="presentation" onMouseDown={onClose}><section className="change-table-modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}><div className="table-modal-header"><div><span className="card-title">Regulatory intelligence</span><h2>{title}</h2></div><button type="button" className="drawer-close" onClick={onClose} aria-label="Close table"><X size={20} /></button></div><div className="table-controls"><label><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search regulations" /></label><select value={priority} onChange={(event) => setPriority(event.target.value)}><option value="all">All priorities</option><option value="critical">Critical</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></div><div className="change-table-wrap"><table><thead><tr><th>Regulator</th><th>Regulatory change</th><th>Priority</th><th>Impacted teams</th><th>Action due</th><th>Status</th></tr></thead><tbody>{rows.map((change) => <tr key={change.id} onClick={() => onSelect(change.id)}><td className="table-regulator">{change.regulator}</td><td><strong>{change.title}</strong><span>{change.summary}</span></td><td><span className={`priority-badge ${change.priority}`}>{change.priority}</span></td><td>{change.departments.join(', ') || 'Unassigned'}</td><td>{formatDueDate(change.due_at)}</td><td><span className="table-status">{change.review_status.replaceAll('_', ' ')}</span></td></tr>)}</tbody></table></div></section></div>;
}

export default RegulatoryChangeTable;
