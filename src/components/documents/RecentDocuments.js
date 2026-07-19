import { recentDocuments } from '../../data/mockDashboardData';
import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

function RecentDocuments() {
  const { openTable } = useRegulatoryDetails();
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Recent Documents</span>
      </div>
      <div className="card-body">
        {recentDocuments.map((doc) => (
          <button type="button" key={doc.id} className="document-card" onClick={() => openTable(`Documents from ${doc.regulator}`)}>
            <div className="document-header">
              <div>
                <div className="document-name">{doc.name}</div>
                <div className="document-regulator">{doc.regulator}</div>
              </div>
              <span className={`priority-badge ${doc.priority}`}>{doc.priority}</span>
            </div>
            <div className="document-dates">
              <span>Published: {doc.published}</span>
              <span>Effective: {doc.effective}</span>
            </div>
            <div className="document-summary">{doc.summary}</div>
            <div className="document-footer">
              <div className="impact-bar">
                <div
                  className="impact-bar-fill"
                  style={{ width: `${doc.impactScore}%` }}
                />
              </div>
              <span className="impact-score">{doc.impactScore}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentDocuments;
