import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';

const INITIAL_CLASSES = [
  { id: 'c1', subject: 'Front End Engineering-II (25CSE0203)', day: 'Mon', time: '09:00 - 10:30' },
  { id: 'c2', subject: 'Database Management Systems', day: 'Tue', time: '10:30 - 12:00' },
  { id: 'c3', subject: 'Java Collections Lab', day: 'Wed', time: '02:00 - 04:00' },
];

const INITIAL_FLASHCARDS = [
  { id: 'fc1', deck: 'DBMS', q: 'What is BCNF (Boyce-Codd Normal Form)?', a: 'A relation is in BCNF if for every non-trivial functional dependency X -> Y, X is a superkey.' },
  { id: 'fc2', deck: 'React', q: 'What is the purpose of useMemo in React?', a: 'Caches the result of an expensive calculation between re-renders until its dependencies change.' },
  { id: 'fc3', deck: 'Java', q: 'Difference between HashMap and ConcurrentHashMap?', a: 'ConcurrentHashMap is thread-safe using bucket-level locking/CAS and disallows null keys/values.' },
];

const INITIAL_EXAMS = [
  { id: 'ex1', name: 'ST-2 End-Term Practical', subject: '25CSE0203 Front End Engineering-II', date: '2026-12-18' },
  { id: 'ex2', name: 'DBMS Theory & SQL Viva', subject: 'Database Management Systems', date: '2026-12-22' },
];

export default function AcademicPlanner() {
  const { showToast } = useToast();
  const [classes, setClasses] = useLocalStorage('pathpilot_timetable', INITIAL_CLASSES);
  const [subjectInput, setSubjectInput] = useState('');
  const [dayInput, setDayInput] = useState('Mon');
  const [timeInput, setTimeInput] = useState('09:00 - 10:00');

  const [cards, setCards] = useLocalStorage('pathpilot_flashcards', INITIAL_FLASHCARDS);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [newDeck, setNewDeck] = useState('');
  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');

  const [exams, setExams] = useLocalStorage('pathpilot_exams', INITIAL_EXAMS);
  const [examName, setExamName] = useState('');
  const [examSubject, setExamSubject] = useState('');
  const [examDate, setExamDate] = useState('');

  const addClass = (e) => {
    e.preventDefault();
    if (!subjectInput.trim()) return;
    setClasses([...classes, { id: Date.now().toString(), subject: subjectInput.trim(), day: dayInput, time: timeInput }]);
    setSubjectInput('');
    showToast('Class added to weekly timetable!', 'success');
  };

  const addFlashcard = (e) => {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    setCards([...cards, { id: Date.now().toString(), deck: newDeck.trim() || 'General', q: newQ.trim(), a: newA.trim() }]);
    setNewDeck('');
    setNewQ('');
    setNewA('');
    showToast('New flashcard created!', 'success');
  };

  const addExam = (e) => {
    e.preventDefault();
    if (!examName.trim() || !examDate) return;
    setExams([...exams, { id: Date.now().toString(), name: examName.trim(), subject: examSubject.trim() || 'Core CS', date: examDate }]);
    setExamName('');
    setExamSubject('');
    setExamDate('');
    showToast('Exam countdown scheduled!', 'success');
  };

  const getDaysLeft = (dateStr) => {
    const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? `${diff} days left` : 'Completed';
  };

  const currentCard = cards[cardIndex % Math.max(cards.length, 1)];

  return (
    <section aria-labelledby="planner-heading">
      <div className="hero" style={{ padding: '2rem' }}>
        <span className="hero-badge">📅 Academic OS • Schedule & Active Recall</span>
        <h1 id="planner-heading">Academic Planner, Flashcards & Exam Countdowns</h1>
        <p style={{ marginBottom: 0 }}>
          Organize your weekly university lectures, test your memory with interactive flip flashcards,
          and track upcoming practicals and viva deadlines.
        </p>
      </div>

      {/* Section 1: Weekly Timetable */}
      <div className="card" style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontSize: '1.3rem', marginBottom: '0.85rem' }}>🗓 Weekly Class Timetable</h2>
        <form onSubmit={addClass} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Subject name (e.g., Data Engineering)"
            value={subjectInput}
            onChange={(e) => setSubjectInput(e.target.value)}
            required
          />
          <select className="btn btn-outline" value={dayInput} onChange={(e) => setDayInput(e.target.value)}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <input
            type="text"
            className="search-input"
            style={{ minWidth: '140px', flex: '0 1 160px' }}
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">+ Add Class</button>
        </form>

        <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} style={{ padding: '0.85rem', borderRadius: '10px', backgroundColor: 'var(--surface-elevated)', border: '1px solid var(--border-color)' }}>
              <strong style={{ color: 'var(--accent-primary)', display: 'block', marginBottom: '0.5rem' }}>{day}</strong>
              {classes.filter((c) => c.day === day).length === 0 ? (
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>No classes scheduled</span>
              ) : (
                classes
                  .filter((c) => c.day === day)
                  .map((c) => (
                    <div key={c.id} style={{ padding: '0.55rem', borderRadius: '8px', backgroundColor: 'var(--surface-card)', marginBottom: '0.45rem', fontSize: '0.85rem' }}>
                      <div style={{ fontWeight: 700 }}>{c.subject}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>{c.time}</div>
                    </div>
                  ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Active Recall Flashcards & Exam Countdowns */}
      <div className="grid-cards">
        <div className="card">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.85rem' }}>🧠 Active Recall Flashcards</h2>
          {currentCard && (
            <div
              onClick={() => setFlipped(!flipped)}
              style={{
                padding: '1.75rem',
                borderRadius: '12px',
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--accent-primary)',
                textAlign: 'center',
                cursor: 'pointer',
                minHeight: '150px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                marginBottom: '0.85rem',
              }}
            >
              <span className="badge badge-primary" style={{ alignSelf: 'center', marginBottom: '0.5rem' }}>
                {currentCard.deck} • {flipped ? 'Answer' : 'Question (Click to Flip)'}
              </span>
              <strong style={{ fontSize: '1.05rem' }}>{flipped ? currentCard.a : currentCard.q}</strong>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => {
                setFlipped(false);
                setCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
              }}
            >
              ← Prev
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => setFlipped(!flipped)}>
              🔄 Flip Card
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => {
                setFlipped(false);
                setCardIndex((prev) => (prev + 1) % cards.length);
              }}
            >
              Next →
            </button>
          </div>

          <form onSubmit={addFlashcard} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <input type="text" className="search-input" placeholder="Deck (e.g., Java, DBMS)" value={newDeck} onChange={(e) => setNewDeck(e.target.value)} />
            <input type="text" className="search-input" placeholder="Question" value={newQ} onChange={(e) => setNewQ(e.target.value)} required />
            <input type="text" className="search-input" placeholder="Answer" value={newA} onChange={(e) => setNewA(e.target.value)} required />
            <button type="submit" className="btn btn-outline btn-sm">+ Add Flashcard</button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '0.85rem' }}>⏳ Exam Countdowns</h2>
          <form onSubmit={addExam} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <input type="text" className="search-input" placeholder="Exam name (e.g., ST-2 Viva)" value={examName} onChange={(e) => setExamName(e.target.value)} required />
            <input type="text" className="search-input" placeholder="Subject" value={examSubject} onChange={(e) => setExamSubject(e.target.value)} />
            <input type="date" className="search-input" value={examDate} onChange={(e) => setExamDate(e.target.value)} required />
            <button type="submit" className="btn btn-primary btn-sm">+ Add Exam Countdown</button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {exams.map((ex) => (
              <div
                key={ex.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--surface-elevated)',
                }}
              >
                <div>
                  <strong>{ex.name}</strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {ex.subject} • {ex.date}
                  </div>
                </div>
                <span className="badge badge-primary">{getDaysLeft(ex.date)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}