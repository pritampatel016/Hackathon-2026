import { getSession } from '../auth/session';

const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api/v1';

async function get(path) {
  const session = getSession();
  if (!session?.accessToken) throw new Error('Please sign in to view dashboard data.');
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });
  if (!response.ok) throw new Error(`Dashboard request failed (${response.status})`);
  return response.json();
}

export function getDashboardData() {
  return Promise.all([
    get('/dashboard/regulatory-pulse'),
    get('/dashboard/kpis'),
    get('/dashboard/publications'),
    get('/dashboard/tasks'),
    get('/dashboard/changes'),
  ]).then(([pulse, kpis, publications, tasks, changes]) => ({ pulse, kpis, publications, tasks, changes }));
}
