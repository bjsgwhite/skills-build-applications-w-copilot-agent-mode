import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard, type ApiResponse } from './CapabilityCard.js';

export default function Workouts() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    getJson<ApiResponse>('/api/workouts/suggestions/mona@example.com')
      .then((response) => { if (active) setData(response); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." data={data} loading={loading} error={error} />;
}
