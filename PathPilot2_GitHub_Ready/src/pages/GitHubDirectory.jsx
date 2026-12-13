import { Link } from 'react-router-dom';
import { useRoadmap } from '../context/RoadmapContext';
import { useToast } from '../context/ToastContext';
import { CURATED_REPOS_BY_TRACK } from '../api/githubService';

export default function GitHubDirectory() {
  const { tracks } = useRoadmap();
  const { showToast } = useToast();

  const handleCopyClone = (url) => {
    navigator.clipboard?.writeText(`git clone ${url}.git`);
    showToast('Git clone command copied to clipboard!', 'success');
  };

  return (
    <section aria-labelledby="git-dir-heading">
      <div className="hero" style={{ padding: '2rem' }}>
        <span className="hero-badge">🐙 Open-Source Engineering Hub</span>
        <h1 id="git-dir-heading">Curated GitHub Repositories & Codebases by Subject</h1>
        <p style={{ marginBottom: 0 }}>
          Direct access to official documentation repos, interactive roadmaps, algorithm collections,
          and production starter templates across all {tracks.length} subjects. Click any repository
          to open it on GitHub or copy its <code>git clone</code> command.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
        {tracks.map((track) => {
          const repos = CURATED_REPOS_BY_TRACK[track.id] || [];
          return (
            <div key={track.id}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <span className="badge badge-primary" style={{ marginBottom: '0.35rem' }}>
                    {track.category}
                  </span>
                  <h2 style={{ fontSize: '1.35rem' }}>{track.title}</h2>
                </div>
                <Link
                  to={`/tracks/${track.id}?tab=resources`}
                  className="btn btn-sm btn-outline"
                >
                  Open Live API Explorer for {track.category} →
                </Link>
              </div>

              <div className="grid-cards">
                {repos.map((repo) => (
                  <article key={repo.id} className="card repo-card">
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.6rem',
                          marginBottom: '0.65rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                          <img
                            src={repo.owner.avatar_url}
                            alt={repo.owner.login}
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              border: '1px solid var(--border-color)',
                            }}
                          />
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontWeight: 700,
                              fontSize: '0.96rem',
                              color: 'var(--accent-primary)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {repo.full_name}
                          </a>
                        </div>
                        <span className="badge">{repo.language}</span>
                      </div>

                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                        {repo.description}
                      </p>

                      <div
                        style={{
                          fontSize: '0.82rem',
                          backgroundColor: 'var(--surface-elevated)',
                          borderLeft: '3px solid var(--accent-cyan)',
                          padding: '0.55rem 0.75rem',
                          borderRadius: '6px',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <strong>Study Value:</strong> {repo.whyRecommended}
                      </div>
                    </div>

                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.82rem',
                          color: 'var(--text-secondary)',
                          paddingTop: '0.65rem',
                          borderTop: '1px solid var(--border-color)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <span>⭐ {repo.stargazers_count.toLocaleString()} Stars</span>
                        <span>🍴 {repo.forks_count.toLocaleString()} Forks</span>
                      </div>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                          style={{ flex: 1 }}
                        >
                          Open on GitHub ↗
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => handleCopyClone(repo.html_url)}
                        >
                          📋 Clone
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}