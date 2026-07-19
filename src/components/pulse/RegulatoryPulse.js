import { Radio } from 'lucide-react';
import { regulatoryPulseData } from '../../data/mockDashboardData';
import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

function PulseItem({ item, onOpen }) {
  return (
    <button type="button" className="regulatory-pulse-item" onClick={() => onOpen(item.id)}>
      <span className={`pulse-severity-dot ${item.priority}`} aria-hidden="true" />
      <span className="pulse-regulator">{item.regulator}</span>
      <span className="pulse-arrow" aria-hidden="true">→</span>
      <span className="pulse-update">{item.update}</span>
    </button>
  );
}

function RegulatoryPulse() {
  const { openDetail } = useRegulatoryDetails();
  return (
    <section className="regulatory-pulse" aria-label="Regulatory Pulse live updates">
      <div className="regulatory-pulse-label">
        <Radio size={14} aria-hidden="true" />
        <span>Regulatory Pulse</span>
        <span className="pulse-live">Live</span>
      </div>

      <div className="regulatory-pulse-viewport">
        <div className="regulatory-pulse-track">
          <div className="regulatory-pulse-group">
            {regulatoryPulseData.map((item) => (
              <PulseItem key={item.id} item={item} onOpen={openDetail} />
            ))}
          </div>
          <div className="regulatory-pulse-group" aria-hidden="true">
            {regulatoryPulseData.map((item) => (
              <PulseItem key={`${item.id}-duplicate`} item={item} onOpen={openDetail} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RegulatoryPulse;
