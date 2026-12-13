import { memo } from 'react';
import { Link } from 'react-router-dom';

function TrackCardComponent({ track, completedIds }) {
  const completedCount = track.milestones.filter((m) =>
    completedIds.includes(m.id)
  ).length;
  const percent = Math.round((completedCount / track.milestones.length) * 100);

  return (
    <article className="card">
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.75rem',
          }}
        >
          <span className="badge">{track.category}</span>
          <span
            className={`badge ${
              track.difficulty === 'Beginner'
                ? 'badge-success'
                : track.difficulty === 'Advanced'
                ? 'badge-warning'
                : ''
            }`}
          >
            {track.difficulty}
          </span>
        </div>
        <h3 style={{ marginBottom: '0.5rem' }}>{track.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {track.description}
        </p>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.4rem',
          }}
        >
          <span>
            {completedCount}/{track.milestones.length} Milestones
          </span>
          <span>{percent}%</span>
        </div>
        <div className="progress-track" style={{ marginBottom: '1rem' }}>
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Est. {track.durationWeeks} weeks
          </span>
          <Link to={`/tracks/${track.id}`} className="btn btn-primary btn-sm">
            Open Roadmap →
          </Link>
        </div>
      </div>
    </article>
  );
}

// React.memo prevents unnecessary re-renders when sibling state changes (Lectures 73-84)
export const TrackCard = memo(TrackCardComponent);
