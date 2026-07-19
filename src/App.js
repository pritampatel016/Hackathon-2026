import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { getSession } from './auth/session';
import AppShell from './layout/AppShell';
import Dashboard from './pages/Dashboard';
import PlaceholderPage from './pages/PlaceholderPage';
import Login from './pages/Login';
import './styles/tokens.css';
import './styles/dashboard.css';

function ProtectedRoute() {
  return getSession() ? <Outlet /> : <Navigate to="/login" replace />;
}

function LoginRoute() {
  return getSession() ? <Navigate to="/" replace /> : <Login />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<LoginRoute />} />
        <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route
            path="regulations"
            element={
              <PlaceholderPage
                title="Regulations"
                description="Browse and search all monitored European regulations."
              />
            }
          />
          <Route
            path="ai-insights"
            element={
              <PlaceholderPage
                title="AI Insights"
                description="AI-powered analysis and recommendations for regulatory changes."
              />
            }
          />
          <Route
            path="heatmap"
            element={
              <PlaceholderPage
                title="Compliance Heatmap"
                description="Visual risk mapping across departments and jurisdictions."
              />
            }
          />
          <Route
            path="impact"
            element={
              <PlaceholderPage
                title="Impact Analysis"
                description="Assess business impact and implementation effort for each regulation."
              />
            }
          />
          <Route
            path="tasks"
            element={
              <PlaceholderPage
                title="Tasks"
                description="Manage compliance tasks and workflow approvals."
              />
            }
          />
          <Route
            path="reports"
            element={
              <PlaceholderPage
                title="Reports"
                description="Generate audit-ready compliance reports and exports."
              />
            }
          />
          <Route
            path="ai-chat"
            element={
              <PlaceholderPage
                title="AI Chat"
                description="Conversational AI assistant for regulatory queries."
              />
            }
          />
          <Route
            path="settings"
            element={
              <PlaceholderPage
                title="Settings"
                description="Configure monitoring scope, alerts, and integrations."
              />
            }
          />
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
