import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { COMPLIANCE_SCORE } from '../../data/mockDashboardData';

function ComplianceGauge() {
  const data = [
    { value: COMPLIANCE_SCORE },
    { value: 100 - COMPLIANCE_SCORE },
  ];

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Compliance Readiness</span>
      </div>
      <div className="card-body">
        <div className="chart-container" style={{ position: 'relative' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="70%"
                startAngle={180}
                endAngle={0}
                innerRadius={70}
                outerRadius={95}
                dataKey="value"
                stroke="none"
              >
                <Cell fill="url(#gaugeGradient)" />
                <Cell fill="rgba(148, 163, 184, 0.1)" />
              </Pie>
              <defs>
                <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#14b8a6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </PieChart>
          </ResponsiveContainer>
          <div
            style={{
              position: 'absolute',
              top: '55%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 700, color: '#14b8a6' }}>
              {COMPLIANCE_SCORE}%
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Overall Score</div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#64748b', padding: '0 20px' }}>
          <span>0%</span>
          <span>Target: 95%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}

export default ComplianceGauge;
