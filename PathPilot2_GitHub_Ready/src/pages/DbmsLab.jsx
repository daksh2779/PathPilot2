import { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';

export default function DbmsLab() {
  const [summary, setSummary] = useState([]);
  const [courses, setCourses] = useState([]);
  const [problems, setProblems] = useState([]);
  const [sprints, setSprints] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [statusMsg, setStatusMsg] = useState('Connecting to Supabase...');
  const [loading, setLoading] = useState(true);

  const loadDatabaseData = async () => {
    if (!supabase) {
      setStatusMsg('Supabase env variables missing — running in offline mode.');
      setLoading(false);
      return;
    }

    setLoading(true);
    const [sumRes, courseRes, probRes, sprintRes, logRes] = await Promise.all([
      supabase.from('vw_student_academic_summary').select('*').order('student_id'),
      supabase.from('courses').select('*').order('course_code'),
      supabase.from('dsa_problems').select('*').order('problem_id'),
      supabase.from('study_sprints').select('*').order('sprint_id', { ascending: false }),
      supabase.from('audit_logs').select('*').order('log_id', { ascending: false }).limit(12),
    ]);

    if (sumRes.error) {
      setStatusMsg(`Database Error: ${sumRes.error.message}`);
    } else {
      setSummary(sumRes.data || []);
      setCourses(courseRes.data || []);
      setProblems(probRes.data || []);
      setSprints(sprintRes.data || []);
      setAuditLogs(logRes.data || []);
      setStatusMsg('Connected to Supabase PostgreSQL (8 Relations + SQL View + 2 Triggers Live)');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadDatabaseData();
  }, []);

  const handleSolveProblem = async (problemId) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('student_dsa_submissions')
      .insert([{ student_id: 1, problem_id: problemId, status: 'Solved', time_taken_mins: 20 }]);

    if (error) {
      setStatusMsg(`SQL Error: ${error.message}`);
    } else {
      setStatusMsg(`Inserted Solved record for Problem #${problemId} -> trg_after_dsa_solved fired!`);
      await loadDatabaseData();
    }
  };

  return (
    <div style={{ padding: '2rem 0', maxWidth: '1150px', margin: '0 auto' }}>
      <h1>24CSE0209 DBMS Live Relational Console</h1>
      <p style={{ padding: '0.85rem 1rem', background: '#1e293b', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <strong>RDBMS Status:</strong> {loading ? 'Querying PostgreSQL...' : statusMsg}
      </p>

      <h2>1. SQL View: vw_student_academic_summary (JOIN & GROUP BY)</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.75rem' }}>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Full Name</th>
            <th>Branch</th>
            <th>Courses Enrolled</th>
            <th>Avg Attendance %</th>
            <th>DSA Solved (Trigger)</th>
          </tr>
        </thead>
        <tbody>
          {summary.map((s) => (
            <tr key={s.student_id}>
              <td>{s.roll_no}</td>
              <td>{s.full_name}</td>
              <td>{s.branch}</td>
              <td>{s.enrolled_courses}</td>
              <td>{s.avg_attendance_pct ?? 'N/A'}%</td>
              <td><strong>{s.dsa_solved_count}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>2. Courses Relation (Chitkara University Semester-III)</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.75rem' }}>
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Title</th>
            <th>Credits</th>
            <th>Coordinator</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.course_code}>
              <td>{c.course_code}</td>
              <td>{c.course_title}</td>
              <td>{c.credits}</td>
              <td>{c.coordinator_name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>3. DSA Problems Bank (Interactive Trigger Test)</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.75rem' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Problem Title</th>
            <th>Topic</th>
            <th>Difficulty</th>
            <th>Platform</th>
            <th>Live Action</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((p) => (
            <tr key={p.problem_id}>
              <td>{p.problem_id}</td>
              <td>{p.title}</td>
              <td>{p.topic}</td>
              <td>{p.difficulty}</td>
              <td>{p.platform}</td>
              <td>
                <button onClick={() => handleSolveProblem(p.problem_id)}>
                  Mark Solved (Student 1)
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>4. Study Sprints Relation (Synced with /academic-planner)</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.75rem' }}>
        <thead>
          <tr>
            <th>Sprint ID</th>
            <th>Task Title</th>
            <th>Track</th>
            <th>Target Date</th>
            <th>Hours</th>
          </tr>
        </thead>
        <tbody>
          {sprints.map((sp) => (
            <tr key={sp.sprint_id}>
              <td>{sp.sprint_id}</td>
              <td>{sp.task_title}</td>
              <td>{sp.track_name}</td>
              <td>{sp.target_date}</td>
              <td>{sp.duration_hours}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>5. Audit Logs Relation (Populated Automatically by Triggers)</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Log ID</th>
            <th>Student ID</th>
            <th>Trigger Event</th>
            <th>Action Detail</th>
            <th>Logged At</th>
          </tr>
        </thead>
        <tbody>
          {auditLogs.map((log) => (
            <tr key={log.log_id}>
              <td>{log.log_id}</td>
              <td>{log.student_id}</td>
              <td>{log.action_type}</td>
              <td>{log.action_detail}</td>
              <td>{log.logged_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}