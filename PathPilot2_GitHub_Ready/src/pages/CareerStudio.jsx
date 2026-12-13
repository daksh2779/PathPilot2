import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const SAMPLE_JD = `Seeking a Software Engineer Intern proficient in React, JavaScript, TypeScript, REST APIs, SQL, MySQL, Java, Python, Git, Data Structures, and Agile development. Experience building responsive web applications and optimizing database queries is a plus.`;

const INTERVIEW_QUESTIONS = [
  {
    id: 'iq-1',
    company: 'Amazon',
    type: 'Behavioral',
    difficulty: 'Medium',
    question: 'Tell me about a time you had a significant technical disagreement with a teammate or lead. How did you resolve it?',
    tip: 'Use the STAR framework: quantify the impact (e.g., reduced latency by 40%) and show data-driven decision making.',
  },
  {
    id: 'iq-2',
    company: 'Google',
    type: 'Technical',
    difficulty: 'Hard',
    question: 'How does React’s Virtual DOM reconciliation work, and when would you use useMemo or React.memo?',
    tip: 'Explain fiber tree diffing, O(n) heuristic assumptions, referential equality, and avoiding premature optimization.',
  },
  {
    id: 'iq-3',
    company: 'Microsoft',
    type: 'System Design',
    difficulty: 'Medium',
    question: 'Design a relational database schema for an e-learning platform and explain how B+ Tree indexing speeds up course queries.',
    tip: 'Cover 3NF normalization, foreign keys, composite indexes, and read vs write trade-offs.',
  },
];

export default function CareerStudio() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTool, setActiveTool] = useState('ats');

  // ATS Scanner State
  const [resumeSkills, setResumeSkills] = useState(
    `${user?.name || 'Candidate'} — CSE Undergraduate | Skills: React, JavaScript, HTML, CSS, Java, MySQL, Python, Git, REST APIs, Data Structures`
  );
  const [jobDesc, setJobDesc] = useState('');
  const [scanResult, setScanResult] = useState(null);

  // Mock Interview State
  const [selectedQ, setSelectedQ] = useState(INTERVIEW_QUESTIONS[0]);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [timerRunning, setTimerRunning] = useState(false);
  const [starNotes, setStarNotes] = useState({ s: '', t: '', a: '', r: '' });

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const runAtsScan = () => {
    if (!jobDesc.trim()) {
      showToast('Paste a target job description first.', 'info');
      return;
    }
    const keywords = [
      'react', 'javascript', 'typescript', 'rest apis', 'sql', 'mysql',
      'java', 'python', 'git', 'data structures', 'html', 'css', 'agile'
    ];
    const jdLower = jobDesc.toLowerCase();
    const resLower = resumeSkills.toLowerCase();

    const required = keywords.filter((kw) => jdLower.includes(kw));
    const targetPool = required.length > 0 ? required : ['react', 'javascript', 'sql', 'git', 'java'];
    const matched = targetPool.filter((kw) => resLower.includes(kw));
    const missing = targetPool.filter((kw) => !resLower.includes(kw));
    const score = Math.round((matched.length / targetPool.length) * 100);

    setScanResult({ score, matched, missing });
    showToast(`ATS Scan complete: ${score}% match!`, 'success');
  };

  const insertMissingKeyword = (kw) => {
    setResumeSkills((prev) => `${prev}, ${kw.toUpperCase()}`);
    showToast(`Added "${kw}" to your resume skills!`, 'info');
  };

  const formatClock = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <section aria-labelledby="career-heading">
      <div className="hero" style={{ padding: '2rem' }}>
        <span className="hero-badge">🚀 Career Accelerator • ATS & Mock Prep</span>
        <h1 id="career-heading">Resume Studio & Mock Interview Simulator</h1>
        <p style={{ marginBottom: '1rem' }}>
          Optimize your tech resume against real job descriptions with live ATS keyword scoring,
          and practice timed FAANG behavioral and system design interviews using the STAR method.
        </p>
        <div className="tabs" style={{ borderBottom: 'none', marginBottom: 0 }}>
          <button
            type="button"
            className={`tab-btn ${activeTool === 'ats' ? 'active' : ''}`}
            onClick={() => setActiveTool('ats')}
          >
            📄 ATS Keyword & Resume Scanner
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTool === 'interview' ? 'active' : ''}`}
            onClick={() => setActiveTool('interview')}
          >
            🎤 FAANG Mock Interview Simulator
          </button>
        </div>
      </div>

      {activeTool === 'ats' ? (
        <div className="grid-cards" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>ATS Keyword & Job Match Scanner</h2>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Your Resume Summary & Skills
            </label>
            <textarea
              rows={3}
              value={resumeSkills}
              onChange={(e) => setResumeSkills(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem',
                borderRadius: '8px',
                backgroundColor: 'var(--surface-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                marginBottom: '1rem',
              }}
            />

            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Target Job Description
            </label>
            <textarea
              rows={5}
              placeholder="Paste any SWE / Frontend / Full-Stack job description here..."
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem',
                borderRadius: '8px',
                backgroundColor: 'var(--surface-elevated)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                marginBottom: '1rem',
              }}
            />

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={runAtsScan}>
                ⚡ Scan Resume Match
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setJobDesc(SAMPLE_JD)}>
                Load Sample SWE Job
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setJobDesc('');
                  setScanResult(null);
                }}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '0.75rem' }}>ATS Match Score</h3>
            <div
              style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: scanResult?.score >= 75 ? 'var(--accent-green)' : 'var(--accent-primary)',
                marginBottom: '0.5rem',
              }}
            >
              {scanResult ? `${scanResult.score}%` : '0%'}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Scores above 75% typically pass initial automated ATS screening filters.
            </p>

            {scanResult && (
              <>
                <div style={{ marginBottom: '1rem' }}>
                  <strong style={{ fontSize: '0.85rem', color: 'var(--accent-green)' }}>
                    ✓ MATCHED KEYWORDS ({scanResult.matched.length})
                  </strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                    {scanResult.matched.map((kw) => (
                      <span key={kw} className="badge badge-success">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <strong style={{ fontSize: '0.85rem', color: '#f59e0b' }}>
                    ⚠ MISSING KEYWORDS — Click to Insert ({scanResult.missing.length})
                  </strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                    {scanResult.missing.length === 0 ? (
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>None! Great match.</span>
                    ) : (
                      scanResult.missing.map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          className="btn btn-sm btn-outline"
                          onClick={() => insertMissingKeyword(kw)}
                        >
                          + {kw}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid-cards" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {INTERVIEW_QUESTIONS.map((q) => (
              <button
                key={q.id}
                type="button"
                className="card"
                onClick={() => {
                  setSelectedQ(q);
                  setSecondsLeft(180);
                  setTimerRunning(false);
                }}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: selectedQ.id === q.id ? 'var(--accent-primary)' : 'var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem' }}>
                  <span className="badge badge-primary">{q.company}</span>
                  <span className="badge">{q.type}</span>
                </div>
                <strong style={{ fontSize: '0.92rem' }}>{q.question}</strong>
              </button>
            ))}
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <span className="badge badge-primary">{selectedQ.company}</span>
                <span className="badge badge-success">{selectedQ.difficulty}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <strong>⏱ {formatClock(secondsLeft)}</strong>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => setTimerRunning(!timerRunning)}
                >
                  {timerRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(180);
                  }}
                >
                  Reset
                </button>
              </div>
            </div>

            <h3 style={{ marginBottom: '0.6rem' }}>{selectedQ.question}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--accent-cyan)', marginBottom: '1rem' }}>
              💡 <strong>Interviewer Tip:</strong> {selectedQ.tip}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { key: 's', label: 'S — Situation (Context & Challenge)' },
                { key: 't', label: 'T — Task (Your Specific Responsibility)' },
                { key: 'a', label: 'A — Action (Architecture / Code Steps Taken)' },
                { key: 'r', label: 'R — Result (Quantified Outcome & Metrics)' },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>{field.label}</label>
                  <input
                    type="text"
                    className="search-input"
                    style={{ width: '100%', marginTop: '0.2rem' }}
                    value={starNotes[field.key]}
                    onChange={(e) => setStarNotes({ ...starNotes, [field.key]: e.target.value })}
                    placeholder={`Draft your ${field.label.split('—')[0].trim()} point...`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}