import { useState } from 'react';
import { chatSuggestions } from '../../data/mockDashboardData';

function AIChatPanel() {
  const [query, setQuery] = useState('');

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">AI Regulatory Assistant</span>
      </div>
      <div className="card-body">
        <div className="chat-panel">
          <div className="chat-suggestions">
            {chatSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="chat-suggestion"
                onClick={() => setQuery(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
          <div className="chat-input-row">
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about regulations, impact, or compliance actions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="button" className="chat-send-btn">
              Ask AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIChatPanel;
