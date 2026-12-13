import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useRoadmap } from '../context/RoadmapContext';
import { useToast } from '../context/ToastContext';
import { fetchTopicRepositories } from '../api/githubService';
import { Tabs } from '../components/common/Tabs';
import { Modal } from '../components/common/Modal';

export default function TrackDetail() {
  const { trackId } = useParams();
  const {
    tracks,
    completedMilestones,
    toggleMilestone,
    milestoneNotes,
    saveMilestoneNote,
  } = useRoadmap();
  const { showToast } = useToast();

  const track = tracks.find((t) => t.id === trackId);
  const [activeTab, setActiveTab] = useState('milestones');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (track?.milestones?.length) {
      setExpandedId(track.milestones[0].id);
    }
  }, [track]);

  // Modal state for Milestone Study Notes
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  // Live GitHub API state with pagination & retry
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [repoError, setRepoError] = useState(null);

  useEffect(() => {
    if (!track || activeTab !== 'resources') return;
    let isCancelled = false;

    async function loadRepos() {
      setLoadingRepos(true);
      setRepoError(null);
      try {
        const result = await fetchTopicRepositories(track.queryTopic, page);
        if (!isCancelled) {
          setRepos(result.items);
        }
      } catch (err) {
        if (!isCancelled) {
          setRepoError(err.message || 'Failed to load GitHub repositories.');
        }
      } finally {
        if (!isCancelled) {
          setLoadingRepos(false);
        }
      }
    }

    loadRepos();
    return () => {
      isCancelled = true;
    };
  }, [track, activeTab, page]);

  if (!track) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
        <h2>Roadmap Not Found</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          The requested track ID does not exist.
        </p>
        <Link to="/tracks" className="btn btn-primary" style={{ margin: '0 auto' }}>
          Back to Roadmaps
        </Link>
      </div>
    );
  }

  const completedCount = track.milestones.filter((m) =>
    completedMilestones.includes(m.id)
  ).length;
  const totalHours = track.milestones.reduce((sum, m) => sum + m.hours, 0);
  const progressPercent = Math.round((completedCount / track.milestones.length) * 100);

  const openNoteModal = (milestone) => {
    setSelectedMilestone(milestone);
    setNoteDraft(milestoneNotes[milestone.id] || '');
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    saveMilestoneNote(selectedMilestone.id, noteDraft);
    showToast(`Saved study note for "${selectedMilestone.title}"`, 'success');
    setSelectedMilestone(null);
  };

  const handleCopyCode = (code) => {
    navigator.clipboard?.writeText(code);
    showToast('Code snippet copied to clipboard!', 'success');
  };

  return (
    <section>
      {/* Rich Track Overview Header */}
      <div className="hero" style={{ padding: '2rem' }}>
        <Link
          to="/tracks"
          style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem' }}
        >
          ← Back to all roadmaps
        </Link>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginTop: '0.85rem',
            marginBottom: '0.75rem',
          }}
        >
          <span className="badge badge-primary">{track.category}</span>
          <span className="badge badge-success">{track.difficulty}</span>
          <span className="badge">⏱ {track.durationWeeks} Weeks ({totalHours} Study Hrs)</span>
          <span className="badge">
            ✅ {completedCount}/{track.milestones.length} Completed ({progressPercent}%)
          </span>
        </div>

        <h1 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.35rem)', marginBottom: '0.5rem' }}>
          {track.title}
        </h1>
        <p style={{ marginBottom: '1.25rem' }}>{track.description}</p>

        <div className="progress-track" style={{ maxWidth: '520px', marginBottom: '1.25rem' }}>
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {track.careerOutcomes && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Target Roles:
            </span>
            {track.careerOutcomes.map((role) => (
              <span key={role} className="badge">
                🎯 {role}
              </span>
            ))}
          </div>
        )}
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'milestones', label: `📚 Detailed Curriculum & Notes (${track.milestones.length} Modules)` },
          { id: 'viva', label: '🎯 Complete Viva & Interview Question Bank' },
          { id: 'resources', label: '🌐 Live GitHub Repositories (REST API)' },
        ]}
      />

      {/* TAB 1: Expandable Deep-Dive Study Modules */}
      {activeTab === 'milestones' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
            }}
          >
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Click any module header or <strong>Open Study Material</strong> to read full explanations & code examples.
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() =>
                setExpandedId(expandedId ? null : track.milestones[0]?.id)
              }
            >
              {expandedId ? 'Collapse Open Module' : 'Expand First Module'}
            </button>
          </div>

          {track.milestones.map((m, index) => {
            const isDone = completedMilestones.includes(m.id);
            const hasNote = Boolean(milestoneNotes[m.id]);
            const isExpanded = expandedId === m.id;

            return (
              <div
                key={m.id}
                className="card"
                style={{
                  marginBottom: '1.1rem',
                  borderColor: isExpanded
                    ? 'var(--accent-primary)'
                    : isDone
                    ? 'rgba(16, 185, 129, 0.45)'
                    : 'var(--border-color)',
                }}
              >
                {/* Module Header */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.9rem',
                      flex: 1,
                      cursor: 'pointer',
                    }}
                    onClick={() => setExpandedId(isExpanded ? null : m.id)}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => {
                        toggleMilestone(m.id);
                        showToast(
                          isDone ? 'Module marked incomplete' : 'Module marked completed!',
                          isDone ? 'info' : 'success'
                        );
                      }}
                      aria-label={`Mark ${m.title} as completed`}
                      style={{ width: '19px', height: '19px', cursor: 'pointer' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.08rem' }}>
                        Module {index + 1}: {m.title}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {m.level} • Est. {m.hours} hrs {hasNote ? '• 📝 Custom Note Saved' : ''}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${isExpanded ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => setExpandedId(isExpanded ? null : m.id)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? 'Hide Content ▲' : 'Open Study Material ▼'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => openNoteModal(m)}
                    >
                      {hasNote ? 'Edit Note' : '+ Add Note'}
                    </button>
                  </div>
                </div>

                {/* Expanded Rich Study Content */}
                {isExpanded && (
                  <div
                    style={{
                      marginTop: '0.75rem',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                    }}
                  >
                    {/* Overview & Deep Dive */}
                    <div className="study-section-box">
                      <h4 style={{ marginBottom: '0.45rem', color: 'var(--accent-cyan)' }}>
                        📖 Architectural Overview & Deep Dive
                      </h4>
                      <p style={{ marginBottom: '0.65rem', fontWeight: 500 }}>{m.summary}</p>
                      {m.deepDive && (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                          {m.deepDive}
                        </p>
                      )}
                    </div>

                    {/* Key Concepts */}
                    {m.concepts && (
                      <div className="study-section-box">
                        <h4 style={{ marginBottom: '0.55rem', color: 'var(--accent-primary)' }}>
                          📌 Core Syllabus Concepts & Takeaways
                        </h4>
                        <ul
                          style={{
                            paddingLeft: '1.35rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.45rem',
                            fontSize: '0.93rem',
                          }}
                        >
                          {m.concepts.map((concept, idx) => (
                            <li key={idx}>{concept}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Code Example with Copy Button */}
                    {m.codeExample && (
                      <div className="code-block-wrapper">
                        <div className="code-block-header">
                          <span>💻 Practical Implementation Example</span>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => handleCopyCode(m.codeExample)}
                          >
                            Copy Code
                          </button>
                        </div>
                        <pre className="code-block-pre">
                          <code>{m.codeExample}</code>
                        </pre>
                      </div>
                    )}

                    {/* Engineering Best Practices */}
                    {m.bestPractices && (
                      <div className="study-section-box">
                        <h4 style={{ marginBottom: '0.5rem', color: 'var(--accent-success)' }}>
                          ✅ Production Best Practices & Pitfalls to Avoid
                        </h4>
                        <ul
                          style={{
                            paddingLeft: '1.35rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.4rem',
                            fontSize: '0.92rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {m.bestPractices.map((bp, idx) => (
                            <li key={idx}>{bp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Module Viva Questions with Answers */}
                    {m.vivaQuestions && (
                      <div>
                        <h4 style={{ marginBottom: '0.65rem', color: 'var(--accent-warning)' }}>
                          🎯 Exam & Technical Interview Q&A
                        </h4>
                        {m.vivaQuestions.map((item, idx) => (
                          <div key={idx} className="viva-card">
                            <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
                              Q{idx + 1}: {item.q}
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                              <strong>Answer:</strong> {item.a}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* User's Saved Note Preview if Present */}
                    {hasNote && (
                      <div
                        className="study-section-box"
                        style={{ borderLeft: '3px solid var(--accent-primary)' }}
                      >
                        <strong>📝 Your Saved Revision Note:</strong>
                        <p style={{ marginTop: '0.3rem', color: 'var(--text-secondary)' }}>
                          {milestoneNotes[m.id]}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: Consolidated Viva & Interview Prep Bank */}
      {activeTab === 'viva' && (
        <div className="card">
          <h2>All Viva & Interview Questions — {track.title}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Quick revision sheet aggregating every high-yield question across all modules in this track.
          </p>
          {track.milestones.map((m, mIdx) => (
            <div key={m.id} style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--accent-primary)', marginBottom: '0.6rem' }}>
                Module {mIdx + 1}: {m.title}
              </h3>
              {m.vivaQuestions?.map((item, qIdx) => (
                <div key={qIdx} className="viva-card">
                  <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
                    Q: {item.q}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    <strong>Answer:</strong> {item.a}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Live GitHub Repositories via REST API */}
      {activeTab === 'resources' && (
        <div>
          {loadingRepos && <div className="loader">Fetching top repositories from GitHub...</div>}

          {repoError && (
            <div className="card" style={{ borderColor: 'var(--accent-danger)' }}>
              <p className="error-text">{repoError}</p>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => setPage((p) => p)}
              >
                Retry Request
              </button>
            </div>
          )}

          {!loadingRepos && !repoError && (
            <>
              <div className="grid-cards">
                {repos.map((repo) => (
                  <article key={repo.id} className="card">
                    <div>
                      <h4 style={{ marginBottom: '0.35rem' }}>{repo.full_name}</h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {repo.description || 'No description available.'}
                      </p>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span className="badge">⭐ {repo.stargazers_count.toLocaleString()}</span>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '1rem',
                  marginTop: '1.5rem',
                }}
              >
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  ← Previous
                </button>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Page {page}
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  disabled={page >= 5}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next →
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Modal for Personal Study Notes */}
      <Modal
        isOpen={Boolean(selectedMilestone)}
        title={selectedMilestone ? `Study Notes: ${selectedMilestone.title}` : ''}
        onClose={() => setSelectedMilestone(null)}
      >
        <form onSubmit={handleSaveNote}>
          <div className="form-group">
            <label htmlFor="milestone-note-input" className="form-label">
              Personal Revision Notes (Persisted in LocalStorage)
            </label>
            <textarea
              id="milestone-note-input"
              rows={5}
              className="form-input"
              placeholder="Write key takeaways, commands, or viva notes..."
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setSelectedMilestone(null)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Note
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
