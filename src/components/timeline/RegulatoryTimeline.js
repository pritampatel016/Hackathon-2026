import { timelineData } from '../../data/mockDashboardData';
import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

function RegulatoryTimeline() {
  const { openTable } = useRegulatoryDetails();
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Latest Regulatory Updates</span>
      </div>
      <div className="card-body">
        <div className="timeline">
          {timelineData.map((item) => (
            <button type="button" key={item.time + item.text} className={`timeline-item ${item.priority}`} onClick={() => openTable(`Updates from ${item.regulator}`)}>
              <span className="timeline-time">{item.time}</span>
              <div className="timeline-content">
                <div className="timeline-text">{item.text}</div>
                <span className="timeline-regulator">{item.regulator}</span>
                <span className={`priority-badge ${item.priority}`} style={{ marginLeft: 8 }}>
                  {item.priority}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RegulatoryTimeline;
