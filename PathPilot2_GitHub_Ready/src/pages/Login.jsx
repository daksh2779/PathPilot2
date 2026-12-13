// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useRoadmap } from '../context/RoadmapContext';
import { useToast } from '../context/ToastContext';
import { FormInput } from '../components/common/FormInput';

export default function Login() {
  const { login } = useAuth();
  const { tracks } = useRoadmap();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('CSE Undergraduate');
  const [targetTrack, setTargetTrack] = useState(tracks[0]?.id || 'frontend-architect');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    login({ name, email, role, targetTrack });
    showToast(`Welcome to PathPilot, ${name.trim()}!`, 'success');
    navigate('/');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        background:
          'radial-gradient(circle at top right, rgba(99, 102, 241, 0.18), transparent 45%), var(--bg-primary)',
      }}
    >
      <div className="card" style={{ width: '100%', maxWidth: '460px', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <span className="hero-badge">🧭 PathPilot • Learning Navigator</span>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.4rem' }}>
            Start Your Learning Journey
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Enter your details to personalize your career roadmaps and progress dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="signin-name"
            label="Full Name"
            placeholder="e.g. Dr. Sharma or Riya Verma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            autoFocus
          />

          <FormInput
            id="signin-email"
            label="Email Address"
            type="email"
            placeholder="e.g. learner@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <div className="form-group">
            <label htmlFor="signin-role" className="form-label">
              Current Role / Profile
            </label>
            <select
              id="signin-role"
              className="form-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="CSE Undergraduate">CSE Undergraduate</option>
              <option value="Faculty / Evaluator">Faculty / Evaluator</option>
              <option value="Full-Stack Developer">Full-Stack Developer</option>
              <option value="Data & AI Enthusiast">Data & AI Enthusiast</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="signin-track" className="form-label">
              Primary Career Goal
            </label>
            <select
              id="signin-track"
              className="form-input"
              value={targetTrack}
              onChange={(e) => setTargetTrack(e.target.value)}
            >
              {tracks.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.title}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }}
          >
            Launch PathPilot →
          </button>
        </form>
      </div>
    </div>
  );
}