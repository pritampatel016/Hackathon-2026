import { ExternalLink, X } from 'lucide-react';

function RegulatoryDetailDrawer({ change, onClose }) {
  return (
    <div className="regulatory-overlay" role="presentation" onMouseDown={onClose}>
      <aside className="regulatory-drawer" role="dialog" aria-modal="true" aria-label="Regulatory change details" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-topline"><span className={`priority-badge ${change.priority}`}>{change.priority}</span><button type="button" className="drawer-close" onClick={onClose} aria-label="Close details"><X size={20} /></button></div>
        <div className="drawer-regulator">{change.regulator}</div>
        <h2>{change.title}</h2>
        <p className="drawer-summary">{change.summary}</p>
        <div className="drawer-metrics">
          <div><span>Impact score</span><strong>{change.impactScore}/100</strong></div>
          <div><span>AI confidence</span><strong>{change.confidence}%</strong></div>
          <div><span>Action due</span><strong>{change.deadline}</strong></div>
        </div>
        <section className="drawer-section"><h3>What changed</h3><div className="rule-comparison"><div><span>Previous position</span><p>{change.before}</p></div><div><span>New requirement</span><p>{change.after}</p></div></div></section>
        <section className="drawer-section"><h3>Business impact</h3><p>{change.impact}</p><div className="department-chips">{change.departments.map((department) => <span key={department}>{department}</span>)}</div></section>
        <section className="drawer-section"><h3>Recommended action</h3><ol>{change.actions.map((action) => <li key={action}>{action}</li>)}</ol></section>
        <a className="source-link" href={change.sourceUrl} target="_blank" rel="noreferrer">View source publication <ExternalLink size={15} /></a>
      </aside>
    </div>
  );
}

export default RegulatoryDetailDrawer;
