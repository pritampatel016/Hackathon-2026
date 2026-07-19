import { ExternalLink, X } from 'lucide-react';

function formatDueDate(date) {
  return date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(date)) : 'Not set';
}

function RegulatoryDetailDrawer({ change, onClose }) {
  return (
    <div className="regulatory-overlay" role="presentation" onMouseDown={onClose}>
      <aside className="regulatory-drawer" role="dialog" aria-modal="true" aria-label="Regulatory change details" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-topline"><span className={`priority-badge ${change.priority}`}>{change.priority}</span><button type="button" className="drawer-close" onClick={onClose} aria-label="Close details"><X size={20} /></button></div>
        <div className="drawer-regulator">{change.regulator}</div>
        <h2>{change.title}</h2>
        <p className="drawer-summary">{change.summary}</p>
        <div className="drawer-metrics">
          <div><span>Impact score</span><strong>{change.impact_score}/100</strong></div>
          <div><span>AI confidence</span><strong>{change.confidence_score}%</strong></div>
          <div><span>Action due</span><strong>{formatDueDate(change.due_at)}</strong></div>
        </div>
        <section className="drawer-section"><h3>What changed</h3><p>{change.summary}</p></section>
        <section className="drawer-section"><h3>Business impact</h3><p>Impact assessment score: {change.impact_score}/100.</p><div className="department-chips">{change.departments.map((department) => <span key={department}>{department}</span>)}</div></section>
        <section className="drawer-section"><h3>Recommended action</h3>{change.actions.length ? <ol>{change.actions.map((action) => <li key={action}>{action}</li>)}</ol> : <p>No tasks have been assigned yet.</p>}</section>
        <a className="source-link" href={change.source_url} target="_blank" rel="noreferrer">View source publication <ExternalLink size={15} /></a>
      </aside>
    </div>
  );
}

export default RegulatoryDetailDrawer;
