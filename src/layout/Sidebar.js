import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  Grid3x3,
  Target,
  CheckSquare,
  FileBarChart,
  MessageSquare,
  Settings,
  Radar,
} from 'lucide-react';
import { navItems } from '../data/mockDashboardData';

const iconMap = {
  'layout-dashboard': LayoutDashboard,
  'book-open': BookOpen,
  sparkles: Sparkles,
  'grid-3x3': Grid3x3,
  target: Target,
  'check-square': CheckSquare,
  'file-bar-chart': FileBarChart,
  'message-square': MessageSquare,
  settings: Settings,
};

const regulators = ['ECB', 'EBA', 'ESMA', 'DORA', 'PSD3', 'MiCA', 'AML', 'GDPR'];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Radar size={20} />
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">RegRadar</span>
          <span className="sidebar-brand-tagline">Regulatory Change Radar</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-link${isActive ? ' active' : ''}`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div>Monitoring</div>
        <div className="sidebar-regulators">
          {regulators.map((r) => (
            <span key={r} className="regulator-chip">
              {r}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
