import KPICard from '../components/kpi/KPICard';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import PriorityDonutChart from '../components/charts/PriorityDonutChart';
import RegulatoryLineChart from '../components/charts/RegulatoryLineChart';
import RegulatorBarChart from '../components/charts/RegulatorBarChart';
import ComplianceGauge from '../components/charts/ComplianceGauge';
import DepartmentRiskHeatmap from '../components/heatmap/DepartmentRiskHeatmap';
import RegulatoryTimeline from '../components/timeline/RegulatoryTimeline';
import EuropeRegulatoryMap from '../components/map/EuropeRegulatoryMap';
import AIImpactMatrix from '../components/matrix/AIImpactMatrix';
import AIInsightsPanel from '../components/insights/AIInsightsPanel';
import RecentDocuments from '../components/documents/RecentDocuments';
import AIChatPanel from '../components/chat/AIChatPanel';
import ComplianceTaskBoard from '../components/tasks/ComplianceTaskBoard';
import RegulatoryPulse from '../components/pulse/RegulatoryPulse';
import { RegulatoryDetailProvider, useRegulatoryDetails } from '../components/regulatory/RegulatoryDetailContext';
import { useDashboardData } from '../hooks/useDashboardData';

function Dashboard() {
  const { data, loading, error } = useDashboardData();
  return (
    <RegulatoryDetailProvider changes={data.changes}>
      <DashboardContent data={data} loading={loading} error={error} />
    </RegulatoryDetailProvider>
  );
}

function DashboardContent({ data, loading, error }) {
  const { openTable } = useRegulatoryDetails();
  const kpiData = data.kpis ? [
    { id: 'new-regs', label: 'New Regulations', value: data.kpis.new_regulations, delta: 'From live database', trend: 'up', icon: 'file' },
    { id: 'critical-risks', label: 'Critical Changes', value: data.kpis.critical_changes, delta: 'Requires action', trend: 'warning', icon: 'shield' },
    { id: 'pending-alerts', label: 'Pending Alerts', value: data.kpis.pending_alerts, delta: 'Awaiting review', trend: 'up', icon: 'alert' },
    { id: 'open-tasks', label: 'Open Tasks', value: data.kpis.open_tasks, delta: 'In progress', trend: 'neutral', icon: 'clock' },
    { id: 'departments', label: 'Departments Impacted', value: data.kpis.departments_impacted, delta: 'Live coverage', trend: 'neutral', icon: 'building' },
    { id: 'ai-confidence', label: 'AI Confidence Score', value: `${data.kpis.average_ai_confidence}%`, delta: 'Average assessment', trend: 'up', icon: 'brain' },
  ] : [];
  return (
    <>
      {error && <p className="dashboard-data-status" role="alert">{error}</p>}
      {loading && <p className="dashboard-data-status" aria-live="polite">Loading live dashboard data…</p>}
      <RegulatoryPulse items={data.pulse} />

      <div className="kpi-row">
        {kpiData.map((kpi) => (
          <KPICard key={kpi.id} {...kpi} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Regulations by category')} onKeyDown={(event) => event.key === 'Enter' && openTable('Regulations by category')}>
          <CategoryPieChart />
        </div>
        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Priority changes')} onKeyDown={(event) => event.key === 'Enter' && openTable('Priority changes')}>
          <PriorityDonutChart />
        </div>
        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Compliance readiness')} onKeyDown={(event) => event.key === 'Enter' && openTable('Compliance readiness')}>
          <ComplianceGauge />
        </div>

        <div className="span-8 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Regulatory activity')} onKeyDown={(event) => event.key === 'Enter' && openTable('Regulatory activity')}>
          <RegulatoryLineChart />
        </div>
        <div className="span-4">
          <RegulatoryTimeline />
        </div>

        <div className="span-6 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Department risk exposure')} onKeyDown={(event) => event.key === 'Enter' && openTable('Department risk exposure')}>
          <DepartmentRiskHeatmap />
        </div>
        <div className="span-6 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Jurisdictional updates')} onKeyDown={(event) => event.key === 'Enter' && openTable('Jurisdictional updates')}>
          <EuropeRegulatoryMap />
        </div>

        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Regulator activity')} onKeyDown={(event) => event.key === 'Enter' && openTable('Regulator activity')}>
          <RegulatorBarChart />
        </div>
        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('Impact assessments')} onKeyDown={(event) => event.key === 'Enter' && openTable('Impact assessments')}>
          <AIImpactMatrix />
        </div>
        <div className="span-4 interactive-panel" role="button" tabIndex={0} onClick={() => openTable('AI findings')} onKeyDown={(event) => event.key === 'Enter' && openTable('AI findings')}>
          <AIInsightsPanel />
        </div>

        <div className="span-8">
          <RecentDocuments documents={data.publications} />
        </div>
        <div className="span-4">
          <ComplianceTaskBoard tasks={data.tasks} />
        </div>

        <div className="span-12">
          <AIChatPanel />
        </div>
      </div>
    </>
  );
}

export default Dashboard;
