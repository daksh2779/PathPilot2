import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useToast } from '../context/ToastContext';
import { validateStudyGoal } from '../utils/validators';
import { FormInput } from '../components/common/FormInput';

export default function Dashboard() {
  const { user } = useAuth();
  const {
    tracks,
    stats,
    studyGoals,
    addStudyGoal,
    toggleStudyGoal,
    deleteStudyGoal,
  } = useRoadmap();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [targetHours, setTargetHours] = useState('4');
  const [trackId, setTrackId] = useState(tracks[0]?.id || '');
  const [errors, setErrors] = useState({});

  const handleAddGoal = (e) => {
    e.preventDefault();
    const validation = validateStudyGoal({ title, targetHours, trackId });
    if (!validation.isValid) {
      setErrors(validation.errors);
      showToast('Please fix validation errors before submitting.', 'error');
      return;
    }

    setErrors({});
    addStudyGoal({ title: title.trim(), targetHours, trackId });
    setTitle('');
    setTargetHours('4');
    showToast('Study sprint goal added!', 'success');
  };

  return (
    <section aria-labelledby="dashboard-heading">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 id="dashboard-heading">Student Progress Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Logged in as <strong>{user.name}</strong> ({user.rollNo}) • Protected Route
        </p>
      </div>

      {/* KPI Summary Cards (L49-54) */}
      <div className="kpi-grid">
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Overall Completion
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-primary)' }}>
            {stats.completionRate}%
          </strong>
        </div>
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Milestones Completed
          </span>
          <strong style={{ fontSize: '1.85rem' }}>
            {stats.completedCount} / {stats.totalMilestones}
          </strong>
        </div>
        <div className="card">
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Logged Study Hours
          </span>
          <strong style={{ fontSize: '1.85rem', color: 'var(--accent-success)' }}>
            {stats.completedHours} hrs
          </strong>
        </div>
      </div>

      {/* Two-column layout: Validated Form + CRUD Study Goals (L55-72) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        <div className="card">
          <h2>Add Weekly Study Goal</h2>
          <form onSubmit={handleAddGoal} noValidate>
            <FormInput
              id="goal-title"
              label="Goal Title"
              placeholder="e.g. Build Jest tests for Dashboard"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={errors.title}
            />

            <FormInput
              id="goal-hours"
              label="Target Hours"
              type="number"
              min="1"
              max="100"
              value={targetHours}
              onChange={(e) => setTargetHours(e.target.value)}
              error={errors.targetHours}
            />

            <div className="form-group">
              <label htmlFor="goal-track" className="form-label">
                Associated Track
              </label>
              <select
                id="goal-track"
                className="form-input"
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
              >
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              {errors.trackId && <span className="error-text">{errors.trackId}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              + Add Study Goal
            </button>
          </form>
        </div>

        <div className="card">
          <h2>Active Study Sprints ({studyGoals.length})</h2>
          {studyGoals.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              No study goals yet. Create your first sprint goal on the left!
            </p>
          ) : (
            <div>
              {studyGoals.map((goal) => {
                const trackName =
                  tracks.find((t) => t.id === goal.trackId)?.title || 'General';
                return (
                  <div
                    key={goal.id}
                    className={`milestone-row ${goal.completed ? 'completed' : ''}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <input
                        type="checkbox"
                        checked={goal.completed}
                        onChange={() => toggleStudyGoal(goal.id)}
                        aria-label={`Toggle ${goal.title}`}
                      />
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            textDecoration: goal.completed ? 'line-through' : 'none',
                          }}
                        >
                          {goal.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {trackName} • {goal.targetHours} hrs
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        deleteStudyGoal(goal.id);
                        showToast('Study goal deleted', 'info');
                      }}
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
