import {
  FileText,
  AlertTriangle,
  Shield,
  Clock,
  Building2,
  Brain,
} from 'lucide-react';
import { useRegulatoryDetails } from '../regulatory/RegulatoryDetailContext';

const iconMap = {
  file: FileText,
  alert: AlertTriangle,
  shield: Shield,
  clock: Clock,
  building: Building2,
  brain: Brain,
};

function KPICard({ label, value, delta, trend, icon }) {
  const Icon = iconMap[icon] || FileText;
  const { openTable } = useRegulatoryDetails();
  const isNewRegulations = label === 'New Regulations Today';
  const openKpiDetails = () => openTable(label, isNewRegulations ? ['ecb-dora', 'eba-aml', 'gdpr-transfer'] : undefined);

  return (
    <div className="glass-card kpi-card kpi-card-interactive" role="button" tabIndex={0} onClick={openKpiDetails} onKeyDown={(event) => event.key === 'Enter' && openKpiDetails()}>
      <div className="kpi-header">
        <div className="kpi-icon">
          <Icon size={16} />
        </div>
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
      <button type="button" className={`kpi-delta ${trend} kpi-delta-button`} onClick={(event) => { event.stopPropagation(); openKpiDetails(); }}>{delta}</button>
    </div>
  );
}

export default KPICard;
