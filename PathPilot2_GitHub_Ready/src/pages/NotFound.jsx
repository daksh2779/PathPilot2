import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--accent-primary)' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        The route you navigated to does not exist in PathPilot.
      </p>
      <Link to="/" className="btn btn-primary" style={{ margin: '0 auto' }}>
        Return Home
      </Link>
    </div>
  );
}
