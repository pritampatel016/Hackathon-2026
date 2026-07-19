import { impactMatrixData } from '../../data/mockDashboardData';

function AIImpactMatrix() {
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">AI Impact Matrix</span>
      </div>
      <div className="card-body" style={{ paddingBottom: 32 }}>
        <div className="impact-matrix">
          <span className="matrix-quadrant-label q1">Major Projects</span>
          <span className="matrix-quadrant-label q2">Quick Wins</span>
          <span className="matrix-quadrant-label q3">Low Priority</span>
          <span className="matrix-quadrant-label q4">Monitor</span>
          <span className="matrix-axis-label x">Implementation Effort →</span>
          <span className="matrix-axis-label y">Business Impact →</span>

          {impactMatrixData.map((item) => {
            const size = 8 + (item.impact / 100) * 12;
            return (
              <div
                key={item.name}
                className="matrix-dot"
                style={{
                  left: `${item.effort}%`,
                  bottom: `${item.impact}%`,
                  width: size,
                  height: size,
                  transform: 'translate(-50%, 50%)',
                }}
                title={`${item.name} — Impact: ${item.impact}, Effort: ${item.effort}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AIImpactMatrix;
