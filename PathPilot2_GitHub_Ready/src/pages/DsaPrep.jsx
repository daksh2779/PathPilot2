import { useState, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';

const DSA_PROBLEMS = [
  { id: 'dsa-1', title: 'Two Sum', topic: 'Arrays & Hashing', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/two-sum/', hint: 'Use a HashMap to store value -> index in O(n) time.' },
  { id: 'dsa-2', title: 'Best Time to Buy and Sell Stock', topic: 'Arrays & Hashing', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', hint: 'Track minimum price seen so far and update max profit.' },
  { id: 'dsa-3', title: 'Product of Array Except Self', topic: 'Arrays & Hashing', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/product-of-array-except-self/', hint: 'Compute prefix products left-to-right, then suffix products right-to-left.' },
  { id: 'dsa-4', title: 'Maximum Subarray (Kadane’s Algo)', topic: 'Arrays & Hashing', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/maximum-subarray/', hint: 'Reset currentSum to 0 whenever it drops below 0.' },
  { id: 'dsa-5', title: 'Valid Palindrome', topic: 'Two Pointers', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/valid-palindrome/', hint: 'Skip non-alphanumeric characters using left and right pointers.' },
  { id: 'dsa-6', title: '3Sum', topic: 'Two Pointers', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/3sum/', hint: 'Sort array first, fix one element, and run two pointers on remainder.' },
  { id: 'dsa-7', title: 'Container With Most Water', topic: 'Two Pointers', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/container-with-most-water/', hint: 'Always move the pointer pointing to the shorter vertical line.' },
  { id: 'dsa-8', title: 'Longest Substring Without Repeating Characters', topic: 'Sliding Window', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', hint: 'Maintain a Set/Map of active window characters and shrink left pointer on duplicate.' },
  { id: 'dsa-9', title: 'Minimum Window Substring', topic: 'Sliding Window', difficulty: 'Hard', leetcode: 'https://leetcode.com/problems/minimum-window-substring/', hint: 'Expand right until all target frequencies are satisfied, then contract left.' },
  { id: 'dsa-10', title: 'Valid Parentheses', topic: 'Stack & Queue', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/valid-parentheses/', hint: 'Push expected closing brackets onto a Deque/Stack.' },
  { id: 'dsa-11', title: 'Largest Rectangle in Histogram', topic: 'Stack & Queue', difficulty: 'Hard', leetcode: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', hint: 'Use a monotonic increasing stack storing bar indices.' },
  { id: 'dsa-12', title: 'Search in Rotated Sorted Array', topic: 'Binary Search', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', hint: 'At every mid, at least one half (left or right) is strictly sorted.' },
  { id: 'dsa-13', title: 'Reverse Linked List', topic: 'Linked List', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/reverse-linked-list/', hint: 'Maintain prev, curr, and nextTemp pointers iteratively.' },
  { id: 'dsa-14', title: 'Merge K Sorted Lists', topic: 'Linked List', difficulty: 'Hard', leetcode: 'https://leetcode.com/problems/merge-k-sorted-lists/', hint: 'Push list heads into a Min-Heap (PriorityQueue) of size K.' },
  { id: 'dsa-15', title: 'Binary Tree Level Order Traversal', topic: 'Trees & BST', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', hint: 'Use BFS Queue and process queue.size() nodes per level.' },
  { id: 'dsa-16', title: 'Lowest Common Ancestor of a BST', topic: 'Trees & BST', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', hint: 'Split point where p and q lie on opposite sides of root.' },
  { id: 'dsa-17', title: 'Number of Islands', topic: 'Graphs', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/number-of-islands/', hint: 'Run DFS/BFS from every unvisited "1" cell and mark visited.' },
  { id: 'dsa-18', title: 'Course Schedule (Cycle Detection)', topic: 'Graphs', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/course-schedule/', hint: 'Use Kahn’s Topological Sort (in-degree array + BFS queue).' },
  { id: 'dsa-19', title: 'Climbing Stairs', topic: 'Dynamic Programming', difficulty: 'Easy', leetcode: 'https://leetcode.com/problems/climbing-stairs/', hint: 'dp[i] = dp[i-1] + dp[i-2] (Fibonacci recurrence).' },
  { id: 'dsa-20', title: 'Coin Change', topic: 'Dynamic Programming', difficulty: 'Medium', leetcode: 'https://leetcode.com/problems/coin-change/', hint: 'Bottom-up 1D DP array initialized to amount + 1.' },
];

export default function DsaPrep() {
  const [solvedIds, setSolvedIds] = useLocalStorage('pathpilot_dsa_solved', []);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeHint, setActiveHint] = useState(null);
  const [sandboxProblem, setSandboxProblem] = useState(null);
  const [codeDraft, setCodeDraft] = useState('// Write your optimal O(n) solution here\nfunction solve(input) {\n  \n}');
  const { showToast } = useToast();

  const toggleSolved = (id, title) => {
    const exists = solvedIds.includes(id);
    if (exists) {
      setSolvedIds(solvedIds.filter((item) => item !== id));
    } else {
      setSolvedIds([...solvedIds, id]);
      showToast(`Solved: ${title}!`, 'success');
    }
  };

  const filtered = useMemo(() => {
    return DSA_PROBLEMS.filter((p) => {
      const matchSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.topic.toLowerCase().includes(search.toLowerCase());
      const matchDiff = difficulty === 'All' || p.difficulty === difficulty;
      const isSolved = solvedIds.includes(p.id);
      const matchStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Solved' && isSolved) ||
        (statusFilter === 'Unsolved' && !isSolved);
      return matchSearch && matchDiff && matchStatus;
    });
  }, [search, difficulty, statusFilter, solvedIds]);

  const percent = Math.round((solvedIds.length / DSA_PROBLEMS.length) * 100);

  return (
    <section aria-labelledby="dsa-heading">
      <div className="hero" style={{ padding: '2rem' }}>
        <span className="hero-badge">⚡ Placement Prep • Curated Sheet</span>
        <h1 id="dsa-heading">DSA Interview Prep Sheet</h1>
        <p style={{ marginBottom: 0 }}>
          Master high-frequency coding interview patterns across Arrays, Two Pointers, Sliding Window,
          Trees, Graphs, and Dynamic Programming with built-in hints and scratchpad.
        </p>
      </div>

      {/* Progress Summary Card */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-primary)', textTransform: 'uppercase' }}>
              Your DSA Readiness
            </span>
            <h2 style={{ fontSize: '1.5rem', marginTop: '0.2rem' }}>
              {solvedIds.length} / {DSA_PROBLEMS.length} Problems Solved ({percent}%)
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className="badge badge-success">
              Easy: {DSA_PROBLEMS.filter((p) => p.difficulty === 'Easy' && solvedIds.includes(p.id)).length}/
              {DSA_PROBLEMS.filter((p) => p.difficulty === 'Easy').length}
            </span>
            <span className="badge badge-primary">
              Medium: {DSA_PROBLEMS.filter((p) => p.difficulty === 'Medium' && solvedIds.includes(p.id)).length}/
              {DSA_PROBLEMS.filter((p) => p.difficulty === 'Medium').length}
            </span>
            <span className="badge">
              Hard: {DSA_PROBLEMS.filter((p) => p.difficulty === 'Hard' && solvedIds.includes(p.id)).length}/
              {DSA_PROBLEMS.filter((p) => p.difficulty === 'Hard').length}
            </span>
          </div>
        </div>
        <div className="progress-bar-bg" style={{ marginTop: '1rem' }}>
          <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <input
          type="search"
          className="search-input"
          placeholder="Search problem title or pattern (e.g., Sliding Window, DP)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="btn btn-outline"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select
          className="btn btn-outline"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by completion status"
        >
          <option value="All">All Status</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
        </select>
      </div>

      {/* Problem List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {filtered.map((problem) => {
          const isSolved = solvedIds.includes(problem.id);
          return (
            <div key={problem.id} className="card" style={{ padding: '1rem 1.25rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    checked={isSolved}
                    onChange={() => toggleSolved(problem.id, problem.title)}
                    style={{ width: '19px', height: '19px', accentColor: 'var(--accent-primary)', cursor: 'pointer' }}
                    aria-label={`Mark ${problem.title} solved`}
                  />
                  <div>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '1rem',
                        textDecoration: isSolved ? 'line-through' : 'none',
                        color: isSolved ? 'var(--text-secondary)' : 'var(--text-primary)',
                      }}
                    >
                      {problem.title}
                    </span>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                      Pattern: <strong>{problem.topic}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span
                    className={`badge ${
                      problem.difficulty === 'Easy'
                        ? 'badge-success'
                        : problem.difficulty === 'Medium'
                        ? 'badge-primary'
                        : ''
                    }`}
                  >
                    {problem.difficulty}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setActiveHint(activeHint === problem.id ? null : problem.id)}
                  >
                    💡 Hint
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => {
                      setSandboxProblem(problem);
                      setCodeDraft(`// ${problem.title} (${problem.topic})\nfunction solve(nums) {\n  // Optimal approach: ${problem.hint}\n}\n`);
                    }}
                  >
                    ⚡ Sandbox
                  </button>
                  <a
                    href={problem.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    Solve ↗
                  </a>
                </div>
              </div>

              {activeHint === problem.id && (
                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    backgroundColor: 'var(--surface-elevated)',
                    borderLeft: '3px solid var(--accent-cyan)',
                    fontSize: '0.88rem',
                  }}
                >
                  <strong>Optimal Approach Hint:</strong> {problem.hint}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Inline Code Sandbox Modal */}
      {sandboxProblem && (
        <div className="card" style={{ marginTop: '1.75rem', border: '1px solid var(--accent-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3>⚡ Code Scratchpad — {sandboxProblem.title}</h3>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => setSandboxProblem(null)}>
              Close ✕
            </button>
          </div>
          <textarea
            rows={8}
            value={codeDraft}
            onChange={(e) => setCodeDraft(e.target.value)}
            style={{
              width: '100%',
              fontFamily: 'monospace',
              fontSize: '0.9rem',
              padding: '0.85rem',
              borderRadius: '8px',
              backgroundColor: 'var(--surface-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          />
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                navigator.clipboard?.writeText(codeDraft);
                showToast('Solution copied to clipboard!', 'success');
              }}
            >
              📋 Copy Code
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleSolved(sandboxProblem.id, sandboxProblem.title)}
            >
              ✓ Mark Problem Solved
            </button>
          </div>
        </div>
      )}
    </section>
  );
}