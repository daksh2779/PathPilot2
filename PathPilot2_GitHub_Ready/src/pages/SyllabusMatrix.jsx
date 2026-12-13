import { Link } from 'react-router-dom';

const SYLLABUS_MAPPING = [
  {
    lectures: 'Lectures 1 – 6',
    topics: 'HTML5 semantic tags, ARIA accessibility, CSS3 Box Model, Flexbox, CSS Grid, Responsive Mobile-First Layouts',
    implementation: 'Semantic <header>, <nav>, <main>, <section>, <article>, <footer>; CSS Grid auto-fit cards; Flexbox navbar; Dark/Light CSS variables.',
    route: '/tracks',
  },
  {
    lectures: 'Lectures 7 – 18',
    topics: 'ES6+ (let/const, arrow functions, destructuring, spread/rest), Modules, Promises, async/await, Fetch API, localStorage & JSON',
    implementation: 'Modular services & utilities, .map/.filter/.reduce KPI stats, custom useLocalStorage hook for persistent progress & notes.',
    route: '/dashboard',
  },
  {
    lectures: 'Lectures 19 – 36',
    topics: 'Vite setup, JSX, Props, State, Controlled inputs, useState, useEffect, useRef, useMemo, useCallback, Custom Hooks',
    implementation: 'useRef "/" search shortcut, useMemo filtered/sorted roadmaps, useCallback context handlers, useDebounce custom hook.',
    route: '/tracks',
  },
  {
    lectures: 'Lectures 37 – 54',
    topics: 'React Router v6 (Dynamic routes, Nested views, Protected routes, 404), Context API, Global vs Local State, Async loading/error states',
    implementation: 'AuthContext onboarding gate, RoadmapContext global store, ToastContext alerts, /tracks/:trackId dynamic params, ProtectedRoute.',
    route: '/dashboard',
  },
  {
    lectures: 'Lectures 55 – 72',
    topics: 'Form validation, Reusable inputs, Modal, Tabs, Toast notifications, Search/Filter/Sort, REST APIs with retry, Pagination & CRUD',
    implementation: 'Validated Study Sprint & Login forms, Reusable <FormInput />, <Modal />, <Tabs />, live GitHub REST API with retry & pagination, full CRUD goals.',
    route: '/tracks/frontend-architect',
  },
  {
    lectures: 'Lectures 73 – 90',
    topics: 'Jest & React Testing Library (Unit & Integration tests), React.memo, React.lazy & Suspense code splitting, .env & Vercel/Netlify deploy',
    implementation: 'React.lazy route splitting in App.jsx, React.memo on TrackCard, passing Jest test suites (validators & Dashboard CRUD).',
    route: '/',
  },
];

export default function SyllabusMatrix() {
  return (
    <section aria-labelledby="matrix-heading">
      <div className="hero" style={{ padding: '2rem' }}>
        <span className="hero-badge">25CSE0203 • Project Based Evaluation (PBE I, II & III)</span>
        <h1 id="matrix-heading">Course Syllabus Coverage & Architecture Guide</h1>
        <p style={{ marginBottom: 0 }}>
          A live mapping of every lecture block (Lectures 1–90) to its exact implementation inside PathPilot for faculty viva and project evaluation.
        </p>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
              <th style={{ padding: '0.85rem' }}>Lecture Block</th>
              <th style={{ padding: '0.85rem' }}>Syllabus Topics</th>
              <th style={{ padding: '0.85rem' }}>PathPilot Implementation</th>
              <th style={{ padding: '0.85rem' }}>Live Demo</th>
            </tr>
          </thead>
          <tbody>
            {SYLLABUS_MAPPING.map((row) => (
              <tr key={row.lectures} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.9rem', fontWeight: 700, whiteSpace: 'nowrap', color: 'var(--accent-primary)' }}>
                  {row.lectures}
                </td>
                <td style={{ padding: '0.9rem', color: 'var(--text-secondary)' }}>{row.topics}</td>
                <td style={{ padding: '0.9rem' }}>{row.implementation}</td>
                <td style={{ padding: '0.9rem', whiteSpace: 'nowrap' }}>
                  <Link to={row.route} className="btn btn-sm btn-outline">
                    Inspect →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
