import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function Navbar({ theme, onToggleTheme }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    showToast('Signed out successfully.', 'info');
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" aria-label="PathPilot Home">
          <span>🧭 PathPilot</span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/tracks" className="nav-link">
                Subjects & Roadmaps
              </NavLink>
            </li>
            <li>
              <NavLink to="/github-hub" className="nav-link">
                🐙 GitHub Hub
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/syllabus" className="nav-link">
                Syllabus Matrix
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/dsa-prep">DSA Prep</NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/career-studio">Career & ATS</NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/academic-planner">Planner</NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Hi, <strong>{user?.name}</strong>
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
