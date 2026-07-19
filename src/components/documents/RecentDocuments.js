import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

function formatDate(date) {
  return date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(date)) : 'Not published';
}

function RecentDocuments({ documents = [] }) {
  const { openTable } = useRegulatoryDetails();
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Recent Documents</span>
      </div>
      <div className="card-body">
        {documents.map((doc) => (
          <button type="button" key={doc.id} className="document-card" onClick={() => openTable(`Documents from ${doc.regulator}`)}>
            <div className="document-header">
              <div>
                <div className="document-name">{doc.title}</div>
                <div className="document-regulator">{doc.regulator}</div>
              </div>
              <span className={`priority-badge ${doc.priority || 'low'}`}>{doc.priority || 'pending'}</span>
            </div>
            <div className="document-dates">
              <span>Published: {formatDate(doc.published_at)}</span>
              <span>Impact: {doc.impact_score ?? 'Pending'}</span>
            </div>
            <div className="document-summary">{doc.summary}</div>
            <div className="document-footer">
              <div className="impact-bar">
                <div
                  className="impact-bar-fill"
                  style={{ width: `${doc.impact_score || 0}%` }}
                />
              </div>
              <span className="impact-score">{doc.impact_score ?? '—'}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentDocuments;
