import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { priorityData } from '../../data/mockDashboardData';

function PriorityDonutChart() {
  const total = priorityData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Priority Breakdown</span>
      </div>
      <div className="card-body">
        <div className="chart-container" style={{ position: 'relative' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {priorityData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700 }}>{total}</div>
            <div style={{ fontSize: 10, color: '#64748b' }}>Total</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 8 }}>
          {priorityData.map((item) => (
            <span key={item.name} style={{ fontSize: 11, color: '#94a3b8' }}>
              <span style={{ color: item.color, marginRight: 4 }}>●</span>
              {item.name} {item.value}%
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PriorityDonutChart;
