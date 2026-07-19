import { Sparkles } from 'lucide-react';
import { aiInsights } from '../../data/mockDashboardData';

function AIInsightsPanel() {
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">
          <Sparkles size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
          AI Generated Insights
        </span>
      </div>
      <div className="card-body">
        {aiInsights.map((insight) => (
          <div key={insight.id} className="insight-item">
            <div className="insight-text">{insight.text}</div>
            <div className="insight-meta">
              <div className="insight-tags">
                {insight.tags.map((tag) => (
                  <span key={tag} className="insight-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="insight-confidence">{insight.confidence}% confidence</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AIInsightsPanel;
