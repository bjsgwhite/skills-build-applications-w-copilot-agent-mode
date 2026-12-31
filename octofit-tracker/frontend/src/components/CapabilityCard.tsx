type Activity = { type: string; minutes: number; points: number };
type Team = { name: string; members: string[] };
type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };
type Workout = { title: string; reason: string };
export type ApiResponse = {
  activities?: Activity[];
  teams?: Team[];
  leaderboard?: LeaderboardEntry[];
  suggestions?: Workout[];
};

type Props = { title: string; description: string; data: ApiResponse | null; loading: boolean; error: boolean };

export function CapabilityCard({ title, description, data, loading, error }: Props) {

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
