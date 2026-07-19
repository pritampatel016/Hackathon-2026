import { Fragment } from 'react';
import { heatmapData } from '../../data/mockDashboardData';

const levelColors = {
  Critical: ['rgba(239, 68, 68, 0.15)', 'rgba(239, 68, 68, 0.35)', 'rgba(239, 68, 68, 0.55)', 'rgba(239, 68, 68, 0.75)', 'rgba(239, 68, 68, 0.95)'],
  High: ['rgba(249, 115, 22, 0.15)', 'rgba(249, 115, 22, 0.35)', 'rgba(249, 115, 22, 0.55)', 'rgba(249, 115, 22, 0.75)', 'rgba(249, 115, 22, 0.95)'],
  Medium: ['rgba(234, 179, 8, 0.15)', 'rgba(234, 179, 8, 0.35)', 'rgba(234, 179, 8, 0.55)', 'rgba(234, 179, 8, 0.75)', 'rgba(234, 179, 8, 0.95)'],
  Low: ['rgba(34, 197, 94, 0.15)', 'rgba(34, 197, 94, 0.35)', 'rgba(34, 197, 94, 0.55)', 'rgba(34, 197, 94, 0.75)', 'rgba(34, 197, 94, 0.95)'],
};

function getCellColor(level, value) {
  const palette = levelColors[level];
  const index = Math.min(value, palette.length - 1);
  return palette[index];
}

function DepartmentRiskHeatmap() {
  const { departments, levels, values } = heatmapData;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">Departments vs Risk Level</span>
      </div>
      <div className="card-body">
        <div className="heatmap-grid">
          <div />
          {levels.map((level) => (
            <div key={level} className="heatmap-header">
              {level}
            </div>
          ))}

          {departments.map((dept, rowIndex) => (
            <Fragment key={dept}>
              <div className="heatmap-dept">{dept}</div>
              {values[rowIndex].map((val, colIndex) => (
                <div
                  key={`${dept}-${levels[colIndex]}`}
                  className="heatmap-cell"
                  style={{
                    background: getCellColor(levels[colIndex], val),
                    color: val >= 4 ? '#fff' : '#94a3b8',
                  }}
                  title={`${dept} — ${levels[colIndex]}: ${val}`}
                >
                  {val}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DepartmentRiskHeatmap;
