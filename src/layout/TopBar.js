import { Search, Sparkles, Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clearSession, getSession } from '../auth/session';

function TopBar() {
  const navigate = useNavigate();
  const session = getSession();
  const signOut = () => {
    clearSession();
    navigate('/login');
  };
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="search-box">
          <Search size={16} color="#64748b" />
          <input
            type="text"
            placeholder="Search regulations, regulators, documents..."
          />
          <span className="search-shortcut">/</span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="live-indicator">
          <span className="live-dot" />
          Live Monitoring
        </div>
        <span className="sync-time">Last synced: 2 min ago</span>

        <button type="button" className="topbar-btn ai-assistant">
          <Sparkles size={16} />
          AI Assistant
        </button>

        <button type="button" className="topbar-btn notification-btn">
          <Bell size={18} />
          <span className="notification-badge">5</span>
        </button>

        <div className="user-profile">
          <div className="user-avatar">CO</div>
          <div className="user-info">
            <span className="user-name">{session?.displayName || 'Compliance Officer'}</span>
            <span className="user-role">{(session?.role || 'compliance_officer').replaceAll('_', ' ')}</span>
          </div>
          <button type="button" className="topbar-btn" onClick={signOut} aria-label="Sign out"><LogOut size={16} /></button>
        </div>
      </div>
    </header>
  );
}

export default TopBar;
