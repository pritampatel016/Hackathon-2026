import { useEffect, useState } from 'react';
import { getDashboardData } from '../api/dashboard';

const emptyData = { pulse: [], kpis: null, publications: [], tasks: [], changes: [] };

export function useDashboardData() {
  const [data, setData] = useState(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    getDashboardData()
      .then((result) => active && setData(result))
      .catch(() => active && setError('Live dashboard data is unavailable. Start the API service and try again.'))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return { data, loading, error };
}
