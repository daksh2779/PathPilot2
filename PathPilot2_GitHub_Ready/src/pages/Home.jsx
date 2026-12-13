import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRoadmap } from '../context/RoadmapContext';
import { TrackCard } from '../components/roadmap/TrackCard';

export default function Home() {
  const { user } = useAuth();
  const { tracks, completedMilestones, stats } = useRoadmap();

  const totalCurriculumHours = tracks
    .flatMap((t) => t.milestones)
    .reduce((sum, m) => sum + m.hours, 0);

  return (
    <div>
      <section className="hero">
        <span className="hero-badge">
          👋 Welcome, {user?.name || 'Explorer'} • {user?.role || 'CSE Learner'}
        </span>
        <h1>Master Computer Science & Engineering with Interactive Roadmaps</h1>
        <p>
          Dive into structured, module-by-module engineering curriculums featuring deep architectural
          notes, runnable code snippets, exam & viva Q&A banks, live GitHub repository discovery,
          and personal study sprint tracking.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Link to="/tracks" className="btn btn-primary">
            Explore All {tracks.length} Subjects →
          </Link>
          <Link to="/dashboard" className="btn btn-outline">
            My Study Dashboard ({stats.completionRate}% Done)
          </Link>
          <Link to="/syllabus" className="btn btn-outline">
            📋 Evaluation Syllabus Matrix
          </Link>
        </div>
      </section>

      {/* Platform Value Stats */}
      <div className="kpi-grid">
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Complete Engineering Tracks
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-primary)' }}>
            {tracks.length} Subjects
          </strong>
        </div>
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Deep-Dive Curriculum Modules
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-cyan)' }}>
            {stats.totalMilestones} Modules
          </strong>
        </div>
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Structured Learning Content
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-success)' }}>
            {totalCurriculumHours}+ Hours
          </strong>
        </div>
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Your Personal Progress
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-warning)' }}>
            {stats.completedCount}/{stats.totalMilestones} Done
          </strong>
        </div>
      </div>

      <section aria-labelledby="featured-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <h2 id="featured-heading">All Engineering & CS Career Tracks</h2>
          <Link to="/tracks" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
            Filter & Search →
          </Link>
        </div>

        <div className="grid-cards">
          {tracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              completedIds={completedMilestones}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
