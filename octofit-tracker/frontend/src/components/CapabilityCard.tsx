import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Props = { title: string; description: string; endpoint: string };
type Activity = { type: string; minutes: number; points: number };
type Team = { name: string; members: string[] };
type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };
type Workout = { title: string; reason: string };
type ApiResponse = {
  activities?: Activity[];
  teams?: Team[];
  leaderboard?: LeaderboardEntry[];
  suggestions?: Workout[];
};

export function CapabilityCard({ title, description, endpoint }: Props) {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    setData(null);

    getJson<ApiResponse>(endpoint)
      .then((response) => {
        if (active) setData(response);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [endpoint]);

  const activities = data?.activities;
  const teams = data?.teams;
  const leaderboard = data?.leaderboard;
  const suggestions = data?.suggestions;

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {error && <p role="alert">Unable to load {title.toLowerCase()}.</p>}
        {!loading && !error && activities && (
          activities.length === 0
            ? <p>No activities found.</p>
            : <ul>{activities.map((activity, index) => <li key={index}>{activity.type}: {activity.minutes} minutes, {activity.points} points</li>)}</ul>
        )}
        {!loading && !error && teams && (
          teams.length === 0
            ? <p>No teams found.</p>
            : <ul>{teams.map((team) => <li key={team.name}>{team.name}: {team.members.join(', ')}</li>)}</ul>
        )}
        {!loading && !error && leaderboard && (
          leaderboard.length === 0
            ? <p>No leaderboard rankings or scores found.</p>
            : <ol>{leaderboard.map((entry) => <li key={entry.teamName}>{entry.teamName}: {entry.totalPoints} points, rank {entry.rank}</li>)}</ol>
        )}
        {!loading && !error && suggestions && (
          suggestions.length === 0
            ? <p>No workout suggestions found.</p>
            : <ul>{suggestions.map((workout) => <li key={workout.title}><strong>{workout.title}</strong>: {workout.reason}</li>)}</ul>
        )}
      </div>
    </section>
  );
}
