export const TRACKS_DATA = [
  {
    id: 'frontend-architect',
    title: 'Modern Frontend Engineering (25CSE0203)',
    category: 'Web Development',
    difficulty: 'Intermediate',
    durationWeeks: 8,
    queryTopic: 'react-frontend-roadmap',
    tagline: 'Complete React, Modern CSS, State Architecture, Testing & Production Deployment',
    description:
      'A comprehensive end-to-end engineering curriculum covering semantic HTML5, responsive CSS Grid/Flexbox, ES6+ async patterns, React Hooks, Router v6, Context/Redux state management, Jest testing, and cloud deployment.',
    prerequisites: ['Basic Computer Literacy', 'HTML/CSS Basics', 'Programming Fundamentals'],
    careerOutcomes: ['Frontend Engineer', 'React UI Developer', 'Full-Stack Web Developer'],
    milestones: [
      {
        id: 'fe-1',
        title: 'Semantic HTML5, Accessibility (a11y) & Responsive CSS Grid/Flexbox',
        hours: 6,
        level: 'Core Foundation',
        summary:
          'Modern web applications start with meaningful document structure and fluid layouts. Semantic tags communicate intent to browsers, search engines, and screen readers, while Flexbox and CSS Grid eliminate brittle float-based positioning.',
        deepDive:
          'The CSS Box Model governs every element on the page: content, padding, border, and margin. Setting box-sizing: border-box ensures padding and borders are included inside an element’s declared width. For 1-dimensional alignment (navbars, toolbars, button groups), Flexbox provides justify-content and align-items. For 2-dimensional responsive card grids, CSS Grid with repeat(auto-fit, minmax(280px, 1fr)) adapts automatically across mobile, tablet, and desktop viewports without excessive media queries.',
        concepts: [
          'Semantic Landmarks: <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer> replace generic <div> soup.',
          'WCAG Accessibility: Proper <label htmlFor>, aria-invalid, aria-live regions, keyboard focus rings, and sufficient color contrast.',
          'CSS Custom Properties (--vars): Dynamic theming (Dark/Light mode) and consistent spacing scales.',
          'Mobile-First Media Queries: Designing base styles for 360px screens and progressively enhancing at 640px, 768px, and 1024px.',
        ],
        codeExample: `/* Mobile-First Responsive Grid + CSS Variables */
:root {
  --card-bg: #162033;
  --accent: #6366f1;
}

.roadmap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.roadmap-card {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}`,
        bestPractices: [
          'Never skip heading levels (h1 -> h2 -> h3) just to resize text; use CSS font-size instead.',
          'Always include a visible focus indicator (:focus-visible) for keyboard-only users.',
          'Use relative units (rem, em, %, clamp()) instead of fixed px for typography and fluid containers.',
        ],
        vivaQuestions: [
          {
            q: 'What is the difference between <section> and <article> in HTML5?',
            a: '<article> represents self-contained, independently distributable content (like a blog post or product card), whereas <section> groups thematically related content within a document.',
          },
          {
            q: 'How does box-sizing: border-box simplify responsive layouts?',
            a: 'It includes padding and border inside the element’s specified width and height, preventing elements from overflowing their grid/flex containers.',
          },
          {
            q: 'When should you choose CSS Grid over Flexbox?',
            a: 'Use Flexbox for 1D linear layouts (row or column) and CSS Grid when you need simultaneous control over both rows and columns.',
          },
        ],
      },
      {
        id: 'fe-2',
        title: 'ES6+ Modern JavaScript, Async/Await, Fetch & Client Storage',
        hours: 8,
        level: 'Core Foundation',
        summary:
          'Master modern ECMAScript syntax, functional array transformations, non-blocking asynchronous network requests, and persistent browser storage.',
        deepDive:
          'JavaScript runs on a single-threaded Event Loop. Long-running tasks like HTTP requests are offloaded to Web APIs and resolved via Microtask/Callback queues. Promises and async/await let developers write asynchronous network code that reads synchronously while gracefully handling network failures with try/catch blocks and retry backoff strategies.',
        concepts: [
          'Block Scoping & Immutability: const by default, let for reassignment, avoiding var hoisting bugs.',
          'Destructuring & Spread/Rest: Cleanly extracting object properties ({ title, hours }) and cloning arrays ([...items, newItem]).',
          'Functional Array Pipelines: Chaining .filter(), .map(), .reduce(), and .sort() without mutating original state.',
          'ES Modules & Storage: Named/default import-export and JSON serialization with localStorage.',
        ],
        codeExample: `// Resilient Fetch Wrapper with Exponential Backoff Retry
export async function fetchWithRetry(url, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP Error: \${response.status}\`);
      return await response.json();
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}`,
        bestPractices: [
          'Always check response.ok when using fetch(), because fetch only rejects on network failure, not HTTP 404 or 500.',
          'Wrap localStorage.getItem/setItem in try/catch blocks to handle Safari private browsing or quota limits.',
        ],
        vivaQuestions: [
          {
            q: 'What is the difference between Promise.all() and Promise.allSettled()?',
            a: 'Promise.all() rejects immediately if any single promise fails, whereas Promise.allSettled() waits for all promises to finish and returns an array of status objects.',
          },
          {
            q: 'Why must objects be passed through JSON.stringify() before storing in localStorage?',
            a: 'Web Storage APIs only store string key-value pairs; storing a raw object converts it to "[object Object]".',
          },
        ],
      },
      {
        id: 'fe-3',
        title: 'React Architecture, Hooks, Custom Hooks & Context State',
        hours: 12,
        level: 'Intermediate',
        summary:
          'Architect scalable single-page applications using declarative JSX components, built-in Hooks, custom reusable hooks, and centralized state management.',
        deepDive:
          'React updates the UI efficiently by comparing a lightweight Virtual DOM tree against the previous snapshot (Reconciliation). Hooks let functional components tap into state and lifecycle events. Lifting state up shares data between siblings, while Context API + useMemo broadcasts global state (Auth, Theme, Cart, Roadmaps) without prop drilling across intermediate components.',
        concepts: [
          'Controlled Components: Binding form inputs to React state via value and onChange for instant validation.',
          'useEffect & Cleanup: Synchronizing with external APIs, event listeners, and timers while cleaning up on unmount.',
          'useRef: Accessing DOM elements directly (e.g., focusing search input on "/" key) or storing mutable values without triggering re-renders.',
          'Custom Hooks: Encapsulating stateful logic (useDebounce, useLocalStorage) so multiple components share behavior cleanly.',
        ],
        codeExample: `// Custom Hook: useDebounce for Search Inputs
import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}`,
        bestPractices: [
          'Never call Hooks inside loops, conditions, or nested functions—always call them at the top level of your component.',
          'Derive computed values (like filtered lists or KPI totals) during render with useMemo instead of duplicating them in useState.',
        ],
        vivaQuestions: [
          {
            q: 'What happens if you omit the dependency array in useEffect?',
            a: 'The effect runs after every single render, which can cause infinite loops if the effect updates state.',
          },
          {
            q: 'How does useMemo differ from useCallback?',
            a: 'useMemo caches the computed return value of a function, while useCallback caches the function reference itself between renders.',
          },
        ],
      },
      {
        id: 'fe-4',
        title: 'React Router v6, Performance Optimization & Jest Testing',
        hours: 10,
        level: 'Advanced',
        summary:
          'Implement nested & protected routes, split production bundles with React.lazy, prevent wasted re-renders with React.memo, and verify quality with Jest.',
        deepDive:
          'As SPAs grow, shipping a single giant JavaScript bundle slows down initial page loads. Route-based code splitting with React.lazy() and <Suspense> downloads page chunks only when the user navigates to them. Combined with React.memo() on list items and Jest + React Testing Library test suites, applications stay fast and regression-free in production.',
        concepts: [
          'Dynamic & Nested Routing: Reading URL parameters with useParams() and protecting private dashboards with wrapper guards.',
          'Code Splitting: React.lazy(() => import("./pages/Dashboard")) paired with <Suspense fallback={...}>.',
          'Render Profiling: Identifying unnecessary child re-renders and stabilizing props with useCallback + React.memo.',
          'Testing Pyramid: Unit testing pure validators with Jest and testing user interactions with @testing-library/react.',
        ],
        codeExample: `// Route-Level Code Splitting & Protected Route Guard
const Dashboard = lazy(() => import('./pages/Dashboard'));

function ProtectedRoute({ isAuthenticated, children }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}`,
        bestPractices: [
          'Query elements in React Testing Library by accessible role or label (getByRole, getByLabelText) rather than CSS classes.',
          'Store API URLs and keys in .env files prefixed with VITE_ and never commit secrets to Git.',
        ],
        vivaQuestions: [
          {
            q: 'How does React.memo decide whether to re-render a component?',
            a: 'It performs a shallow comparison of previous and next props; if all props are referentially equal, React skips re-rendering.',
          },
          {
            q: 'Why do SPAs need a fallback rewrite rule (e.g., /* -> /index.html) when deployed to Vercel or Netlify?',
            a: 'Because client-side routes like /dashboard do not exist as physical files on the server; the host must serve index.html so React Router can handle the URL.',
          },
        ],
      },
    ],
  },
  {
    id: 'dbms-sql',
    title: 'Database Management Systems & MySQL',
    category: 'Core CS & Databases',
    difficulty: 'Intermediate',
    durationWeeks: 7,
    queryTopic: 'mysql-database-design',
    tagline: 'ER Modeling, Normalization (1NF–BCNF), B+ Trees, Stored Procedures & ACID',
    description:
      'Master relational database theory and hands-on MySQL engineering: Entity-Relationship modeling, functional dependencies, normalization, indexing internals, stored programs, triggers, and transaction isolation.',
    prerequisites: ['Discrete Mathematics (Sets & Relations)', 'Basic SQL Queries'],
    careerOutcomes: ['Backend Software Engineer', 'Database Administrator (DBA)', 'Data Engineer'],
    milestones: [
      {
        id: 'db-1',
        title: 'ER Modeling, Keys & Normalization (1NF through BCNF)',
        hours: 8,
        level: 'Core Foundation',
        summary:
          'Eliminate data redundancy and update anomalies by systematically decomposing relational schemas using functional dependencies.',
        deepDive:
          'Poorly designed tables duplicate data across rows, leading to Insertion, Update, and Deletion anomalies. Normalization uses functional dependencies (X -> Y) and candidate keys to decompose relations cleanly while preserving lossless joins and dependency preservation.',
        concepts: [
          'ER & Extended ER Modeling: Strong vs Weak entities (double rectangle), identifying relationships, cardinality ratios (1:1, 1:N, M:N), and specialization/generalization.',
          '1NF & 2NF: Atomic attribute values (1NF) and removing partial dependencies where non-prime attributes depend on part of a composite key (2NF).',
          '3NF & BCNF: Removing transitive dependencies (3NF) and ensuring every determinant is a super key (BCNF).',
        ],
        codeExample: `-- Normalized 3NF Schema with Referential Integrity
CREATE TABLE Departments (
  dept_id INT PRIMARY KEY,
  dept_name VARCHAR(80) UNIQUE NOT NULL
);

CREATE TABLE Students (
  roll_no VARCHAR(15) PRIMARY KEY,
  student_name VARCHAR(100) NOT NULL,
  dept_id INT NOT NULL,
  CONSTRAINT fk_dept FOREIGN KEY (dept_id)
    REFERENCES Departments(dept_id) ON UPDATE CASCADE
);`,
        bestPractices: [
          'Always index foreign key columns in MySQL to speed up JOIN operations and prevent table-wide locks on parent deletes.',
          'Normalize up to 3NF/BCNF for OLTP transactional databases; selectively denormalize only for read-heavy analytical warehouses.',
        ],
        vivaQuestions: [
          {
            q: 'What is the exact difference between 3NF and BCNF?',
            a: 'In 3NF, a dependency X -> Y is allowed if Y is a prime attribute (part of a candidate key). BCNF removes this exception and requires X to be a super key for every non-trivial dependency.',
          },
          {
            q: 'What is a Weak Entity and how is it uniquely identified?',
            a: 'A weak entity lacks its own primary key and depends on an owner (strong) entity; it is identified by combining the owner’s primary key with its own partial key (discriminator).',
          },
        ],
      },
      {
        id: 'db-2',
        title: 'Storage Engines, Indexing, Hashing & B+ Tree Internals',
        hours: 9,
        level: 'Intermediate',
        summary:
          'Understand how InnoDB stores pages on disk and why B+ Trees power high-speed equality and range queries.',
        deepDive:
          'Without an index, a database must perform a full table scan (O(N)). A B+ Tree keeps search keys in internal routing nodes and stores all data pointers in doubly-linked leaf nodes, enabling O(log N) lookups and sequential disk scans for BETWEEN, >, and ORDER BY queries.',
        concepts: [
          'Clustered vs Secondary Indexes: InnoDB stores row data inside the Primary Key B+ Tree (Clustered), while secondary indexes store the primary key as a pointer.',
          'Composite Index Leftmost Prefix Rule: An index on (a, b, c) accelerates queries filtering on (a), (a, b), or (a, b, c), but not (b) alone.',
          'Static vs Dynamic Hashing: O(1) equality lookups using hash buckets vs Extendible Hashing that grows directory depth dynamically.',
        ],
        codeExample: `-- Inspecting Query Execution Plan with EXPLAIN
CREATE INDEX idx_course_grade ON Enrollments (course_code, grade);

EXPLAIN SELECT roll_no, grade
FROM Enrollments
WHERE course_code = '25CSE0203' AND grade >= 8.5;`,
        bestPractices: [
          'Avoid wrapping indexed columns in functions (e.g., WHERE YEAR(created_at) = 2026) as it prevents index usage.',
          'Use covering indexes when a query only selects columns already present inside the index.',
        ],
        vivaQuestions: [
          {
            q: 'Why do databases use B+ Trees instead of standard Binary Search Trees or Hash Indexes?',
            a: 'B+ Trees have high fan-out (hundreds of keys per disk block), keeping tree height very low (3–4 levels for millions of rows), and linked leaf nodes make range queries fast—unlike Hash Indexes.',
          },
          {
            q: 'What is the trade-off of creating too many indexes on a table?',
            a: 'While SELECT queries become faster, every INSERT, UPDATE, and DELETE becomes slower because all associated B+ Trees must also be updated.',
          },
        ],
      },
      {
        id: 'db-3',
        title: 'MySQL Stored Procedures, Cursors, Triggers & ACID Transactions',
        hours: 11,
        level: 'Advanced',
        summary:
          'Encapsulate business rules inside MySQL stored programs and protect concurrent data modifications with ACID guarantees.',
        deepDive:
          'Concurrent transactions can cause race conditions such as Dirty Reads, Non-Repeatable Reads, and Phantom Reads. SQL databases enforce ACID properties using Write-Ahead Logging (WAL), Multi-Version Concurrency Control (MVCC), and row-level locking.',
        concepts: [
          'Stored Procedures & Functions: Modular SQL routines supporting IN, OUT, and INOUT parameters, loops, and exception handlers.',
          'Triggers & Cursors: Automated audit logging on BEFORE/AFTER INSERT/UPDATE/DELETE events and row-by-row cursor traversal.',
          'Transaction Isolation Levels: Read Uncommitted, Read Committed, Repeatable Read (MySQL InnoDB default), and Serializable.',
        ],
        codeExample: `DELIMITER //
CREATE TRIGGER trg_audit_salary
AFTER UPDATE ON Employees
FOR EACH ROW
BEGIN
  IF OLD.salary <> NEW.salary THEN
    INSERT INTO Salary_Audit(emp_id, old_sal, new_sal, changed_at)
    VALUES (NEW.emp_id, OLD.salary, NEW.salary, NOW());
  END IF;
END //
DELIMITER ;`,
        bestPractices: [
          'Keep transactions as short as possible and never wait for external HTTP API calls inside an open database transaction.',
          'Always access multiple tables in a consistent order across transactions to prevent deadlocks.',
        ],
        vivaQuestions: [
          {
            q: 'Explain Dirty Read, Non-Repeatable Read, and Phantom Read.',
            a: 'Dirty Read reads uncommitted changes from another transaction; Non-Repeatable Read sees different values when re-reading the same row; Phantom Read sees newly inserted rows matching a range condition.',
          },
          {
            q: 'How does InnoDB guarantee Atomicity and Durability?',
            a: 'Using Undo Logs (to roll back uncommitted transactions for Atomicity) and Redo Logs / Write-Ahead Logging (to recover committed changes after a crash for Durability).',
          },
        ],
      },
    ],
  },
  {
    id: 'java-backend-systems',
    title: 'Java Programming & Collections Framework',
    category: 'Backend & OOP',
    difficulty: 'Beginner',
    durationWeeks: 9,
    queryTopic: 'java-collections-spring-boot',
    tagline: 'List, Set, Queue, Deque, HashMap Internals, Streams & Concurrent Collections',
    description:
      'Master core Java data structures, time/space complexities, HashMap bucket treeification, Comparable/Comparator sorting, Java 8+ Streams, and thread-safe concurrent collections.',
    prerequisites: ['Object-Oriented Programming (OOP)', 'Basic Java Syntax'],
    careerOutcomes: ['Java Backend Developer', 'Software Development Engineer (SDE)', 'Microservices Architect'],
    milestones: [
      {
        id: 'jb-1',
        title: 'List, Set, Queue & Deque Internals & Complexity',
        hours: 9,
        level: 'Core Foundation',
        summary:
          'Select the right collection implementation by understanding underlying dynamic arrays, doubly-linked lists, heaps, and balanced trees.',
        deepDive:
          'The Java Collections Framework separates interfaces (List, Set, Queue, Deque) from implementations. ArrayList backs data with a contiguous Object[] array (growing by 1.5x when full), making index lookups O(1) and cache-friendly, whereas ArrayDeque provides a resizable circular buffer faster than Stack and LinkedList.',
        concepts: [
          'ArrayList vs LinkedList: O(1) random access vs O(1) insertion at ends; ArrayList wins in almost all real-world workloads due to CPU cache locality.',
          'HashSet vs LinkedHashSet vs TreeSet: Unordered O(1), insertion-ordered O(1), and sorted Red-Black tree O(log N).',
          'PriorityQueue & ArrayDeque: Binary heap for Top-K / Dijkstra algorithms and double-ended queue for BFS/sliding window problems.',
        ],
        codeExample: `// Top-K Largest Elements using Min-Heap PriorityQueue (O(N log K))
public static List<Integer> topKElements(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) {
            minHeap.poll();
        }
    }
    return new ArrayList<>(minHeap);
}`,
        bestPractices: [
          'Program to interfaces (List<String> list = new ArrayList<>()) so implementations can be swapped easily.',
          'Prefer ArrayDeque over java.util.Stack, as Stack inherits from synchronized Vector and adds unnecessary locking overhead.',
        ],
        vivaQuestions: [
          {
            q: 'How does ArrayList grow dynamically when its capacity is exceeded?',
            a: 'It allocates a new internal array roughly 1.5 times the old capacity (oldCapacity + (oldCapacity >> 1)) and copies elements via Arrays.copyOf().',
          },
          {
            q: 'Why does TreeSet not allow null elements while HashSet allows one null?',
            a: 'TreeSet compares elements using compareTo() or Comparator.compare(), which throws a NullPointerException when comparing against null.',
          },
        ],
      },
      {
        id: 'jb-2',
        title: 'Map Hierarchy, HashMap Internals & Custom Sorting',
        hours: 10,
        level: 'Intermediate',
        summary:
          'Deep dive into hash bucket indexing, collision resolution via treeification, and the equals()/hashCode() contract.',
        deepDive:
          'HashMap computes (n - 1) & hash to map keys into an array of buckets. When collisions occur, nodes form a linked list; in Java 8+, once a bucket reaches 8 nodes (and table capacity >= 64), it converts into a balanced Red-Black Tree to prevent O(N) worst-case degradation.',
        concepts: [
          'Load Factor (0.75) & Rehashing: Doubling bucket capacity when size exceeds capacity * 0.75 to keep lookup times O(1).',
          'equals() and hashCode() Contract: Equal objects MUST return the same hashCode; mutable keys break HashMap retrieval.',
          'Comparable vs Comparator: Natural ordering via compareTo() vs flexible multi-field sorting with Comparator.comparing().',
        ],
        codeExample: `// Multi-Criteria Sorting with Comparator
record Student(String name, double cgpa, int rollNo) {}

List<Student> list = new ArrayList<>(List.of(
    new Student("Arnav", 9.1, 2777),
    new Student("Riya", 9.1, 1042)
));

list.sort(Comparator.comparingDouble(Student::cgpa).reversed()
    .thenComparingInt(Student::rollNo));`,
        bestPractices: [
          'Always use immutable objects (like String, Integer, or Java records) as keys in a HashMap.',
          'Use map.computeIfAbsent(key, k -> new ArrayList<>()).add(val) to build adjacency lists cleanly.',
        ],
        vivaQuestions: [
          {
            q: 'What happens if you override equals() in a class without overriding hashCode()?',
            a: 'Two logically equal objects will likely produce different hash codes, land in different HashMap buckets, and fail lookup/deduplication.',
          },
          {
            q: 'How can LinkedHashMap be used to implement an LRU (Least Recently Used) Cache?',
            a: 'By initializing it with accessOrder = true and overriding removeEldestEntry() to return true when size() exceeds max capacity.',
          },
        ],
      },
      {
        id: 'jb-3',
        title: 'Concurrent Collections & Multithreading Safety',
        hours: 11,
        level: 'Advanced',
        summary:
          'Build thread-safe concurrent pipelines using ConcurrentHashMap, CopyOnWriteArrayList, and BlockingQueue.',
        deepDive:
          'Standard collections throw ConcurrentModificationException if structurally modified during iteration (Fail-Fast). Concurrent collections in java.util.concurrent use fine-grained CAS (Compare-And-Swap) operations and bucket-level locking so multiple threads read and write concurrently without locking the entire map.',
        concepts: [
          'ConcurrentHashMap: Lock-free reads and per-bucket CAS/synchronized writes; forbids null keys/values to avoid ambiguity.',
          'CopyOnWriteArrayList: Creates a fresh array copy on writes, ideal for read-heavy event listener registries.',
          'BlockingQueue: Thread-safe producer-consumer handoff with put() and take() blocking semantics.',
        ],
        codeExample: `ConcurrentHashMap<String, LongAdder> apiHits = new ConcurrentHashMap<>();

// Lock-free atomic increment across multiple worker threads
apiHits.computeIfAbsent("/api/roadmaps", k -> new LongAdder()).increment();`,
        bestPractices: [
          'Use atomic compound methods like putIfAbsent(), compute(), and merge() on ConcurrentHashMap instead of check-then-act if-blocks.',
        ],
        vivaQuestions: [
          {
            q: 'Why does ConcurrentHashMap disallow null keys and null values?',
            a: 'In a concurrent environment, if map.get(key) returns null, you cannot tell whether the key is absent or mapped to null without an atomic check.',
          },
          {
            q: 'What is the difference between Fail-Fast and Fail-Safe iterators?',
            a: 'Fail-Fast iterators operate directly on the collection and throw ConcurrentModificationException if modCount changes; Fail-Safe iterators traverse a snapshot/weakly-consistent view without throwing.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering & Cloud Warehouses',
    category: 'Data & AI',
    difficulty: 'Advanced',
    durationWeeks: 10,
    queryTopic: 'data-engineering-spark',
    tagline: 'ETL/ELT Pipelines, Apache Spark, HDFS, Dimensional Modeling & Cloud Data Platforms',
    description:
      'Architect scalable big-data ingestion pipelines, distributed Spark transformations, Star/Snowflake dimensional warehouses, Slowly Changing Dimensions, and cloud data platforms (Snowflake, BigQuery, Redshift).',
    prerequisites: ['SQL & Relational Databases', 'Python Programming'],
    careerOutcomes: ['Data Engineer', 'Analytics Engineer', 'Big Data Platform Engineer'],
    milestones: [
      {
        id: 'de-1',
        title: 'ETL vs ELT, Workflow DAGs & Batch vs Streaming',
        hours: 9,
        level: 'Core Foundation',
        summary:
          'Design reliable data ingestion architectures separating raw data lakes from curated analytical marts.',
        deepDive:
          'Modern cloud warehouses flipped traditional ETL (Extract-Transform-Load) into ELT (Extract-Load-Transform): raw data is landed cheaply into cloud object storage (S3/GCS) and transformed inside elastic compute engines using SQL/Spark.',
        concepts: [
          'Batch vs Streaming: Scheduled micro-batch/hourly jobs vs continuous sub-second event processing with Apache Kafka.',
          'DAG Orchestration: Defining idempotent, retryable task dependencies in Apache Airflow.',
          'Data Lakehouse Architecture: Combining low-cost object storage with ACID table formats (Delta Lake, Apache Iceberg).',
        ],
        codeExample: `# Idempotent Daily Partition Load Pattern
def load_partition(execution_date: str):
    target_path = f"s3://lake/orders/dt={execution_date}/"
    # Overwrite partition ensures re-running the DAG produces identical results
    df.write.mode("overwrite").parquet(target_path)`,
        bestPractices: [
          'Design every pipeline task to be idempotent so re-running a failed job never creates duplicate records.',
          'Partition data lakes by low-cardinality query filters like event_date rather than high-cardinality user_id.',
        ],
        vivaQuestions: [
          {
            q: 'Why has ELT largely replaced traditional ETL in cloud data architectures?',
            a: 'Cloud data warehouses (Snowflake, BigQuery) offer massive parallel compute and cheap storage, allowing raw data to be loaded immediately and transformed flexibly in place.',
          },
          {
            q: 'What is a DAG in data engineering?',
            a: 'A Directed Acyclic Graph representing workflow tasks and their execution order without circular dependencies.',
          },
        ],
      },
      {
        id: 'de-2',
        title: 'Hadoop HDFS & Distributed Processing with Apache Spark / PySpark',
        hours: 14,
        level: 'Intermediate',
        summary:
          'Process massive datasets in-memory across worker nodes using Spark DataFrames, Catalyst Optimizer, and shuffle minimization.',
        deepDive:
          'Spark builds a logical execution plan via lazy transformations (filter, select, withColumn) and optimizes it using the Catalyst Optimizer before triggering physical execution on an action (count, write, collect).',
        concepts: [
          'HDFS Internals: NameNode storing namespace metadata and DataNodes storing replicated 128MB blocks.',
          'Narrow vs Wide Transformations: Narrow (map, filter) stay within a single partition; Wide (groupBy, join) trigger expensive network shuffles.',
          'Broadcast Hash Joins: Replicating small dimension tables to all executors to eliminate shuffles on large fact tables.',
        ],
        codeExample: `from pyspark.sql import SparkSession
from pyspark.sql.functions import broadcast, col, sum as _sum

spark = SparkSession.builder.appName("SalesWarehouse").getOrCreate()
facts = spark.read.parquet("s3://warehouse/fact_sales/")
dims = spark.read.parquet("s3://warehouse/dim_store/")

report = (facts.join(broadcast(dims), "store_id")
          .groupBy("region")
          .agg(_sum("revenue").alias("total_revenue")))`,
        bestPractices: [
          'Never call .collect() on a large DataFrame—it pulls all distributed partitions into the single Driver node and causes OutOfMemoryError.',
          'Store analytical datasets in columnar Parquet format with Snappy compression for predicate pushdown.',
        ],
        vivaQuestions: [
          {
            q: 'Why are Spark transformations called "lazy"?',
            a: 'Spark records transformations in a lineage DAG without computing anything until an Action is called, allowing the Catalyst Optimizer to combine filters and prune unused columns.',
          },
          {
            q: 'How does Apache Parquet improve query speed compared to CSV?',
            a: 'Parquet stores data column-by-column with min/max statistics per row group, allowing engines to skip irrelevant columns and blocks.',
          },
        ],
      },
      {
        id: 'de-3',
        title: 'Dimensional Modeling: Star Schema, Snowflake Schema & SCDs',
        hours: 10,
        level: 'Advanced',
        summary:
          'Structure analytical warehouses for fast BI reporting and accurate historical tracking.',
        deepDive:
          'Unlike OLTP databases optimized for fast writes, OLAP data warehouses organize data into central Fact tables (business events/metrics) surrounded by descriptive Dimension tables.',
        concepts: [
          'Star vs Snowflake Schema: Star keeps dimensions denormalized for single-hop joins; Snowflake normalizes sub-dimensions to save storage.',
          'Slowly Changing Dimensions (SCD): Type 1 (overwrite), Type 2 (versioned rows with effective_from, effective_to, is_current), Type 3 (previous_value column).',
          'Surrogate Keys: Warehouse-generated integer keys decoupling analytics from source system ID changes.',
        ],
        codeExample: `-- Querying Current State from an SCD Type 2 Customer Dimension
SELECT f.order_id, c.customer_name, c.city, f.amount
FROM Fact_Orders f
JOIN Dim_Customer c
  ON f.customer_sk = c.customer_sk
WHERE c.is_current = TRUE;`,
        bestPractices: [
          'Always define the exact grain (e.g., "one row per line item per invoice") before building a Fact table.',
        ],
        vivaQuestions: [
          {
            q: 'Explain the difference between SCD Type 1 and SCD Type 2.',
            a: 'SCD Type 1 overwrites old attribute values (losing history), whereas SCD Type 2 expires the old row and inserts a new row with updated effective dates to preserve full historical accuracy.',
          },
        ],
      },
    ],
  },
  {
    id: 'python-data-science',
    title: 'Python for Data Analysis (NumPy & Pandas)',
    category: 'Data & AI',
    difficulty: 'Beginner',
    durationWeeks: 6,
    queryTopic: 'pandas-numpy-data-analysis',
    tagline: 'Vectorized NumPy Arrays, Percentiles/Quantiles, Pandas DataFrames & Statistical Analysis',
    description:
      'Perform high-speed numerical computing, statistical quantile analysis, missing-value imputation, grouped aggregations, and exploratory data analysis using NumPy and Pandas.',
    prerequisites: ['Basic Python Syntax'],
    careerOutcomes: ['Data Analyst', 'Junior Data Scientist', 'ML Engineer'],
    milestones: [
      {
        id: 'py-1',
        title: 'Vectorized Computing with NumPy & Quantile Statistics',
        hours: 7,
        level: 'Core Foundation',
        summary:
          'Replace slow Python loops with C-backed vectorized ndarray operations and compute percentiles and quantiles accurately.',
        deepDive:
          'NumPy stores homogeneous data types in contiguous memory blocks, enabling SIMD CPU vectorization that runs 10x–100x faster than Python loops.',
        concepts: [
          'ndarray & Broadcasting: Automatically expanding compatible array shapes during arithmetic operations.',
          'Percentiles & Quantiles: Using np.percentile(arr, [25, 50, 75]) and np.quantile(arr, 0.95) for distribution & outlier analysis.',
          'Boolean Indexing: Filtering arrays cleanly using vectorized masks (arr[arr > threshold]).',
        ],
        codeExample: `import numpy as np

latencies_ms = np.array([42, 48, 51, 55, 60, 64, 72, 190])
p50, p90, p95 = np.percentile(latencies_ms, [50, 90, 95])
q25, q75 = np.quantile(latencies_ms, [0.25, 0.75])
print(f"Median: {p50}ms, P95: {p95}ms, IQR: {q75 - q25}ms")`,
        bestPractices: [
          'Use np.nanpercentile() or np.nanquantile() when datasets may contain NaN values so results do not collapse to NaN.',
        ],
        vivaQuestions: [
          {
            q: 'What is the difference between np.percentile() and np.quantile()?',
            a: 'They compute the exact same order statistics, but percentile accepts values on a 0–100 scale (e.g., 75) while quantile uses a 0.0–1.0 probability scale (e.g., 0.75).',
          },
        ],
      },
      {
        id: 'py-2',
        title: 'Data Wrangling, GroupBy & Quantiles with Pandas',
        hours: 9,
        level: 'Intermediate',
        summary:
          'Clean messy real-world tabular datasets, aggregate grouped metrics, and merge relational DataFrames.',
        deepDive:
          'Pandas builds labeled Series and DataFrame structures atop NumPy, offering expressive Split-Apply-Combine aggregations and built-in missing-value handling.',
        concepts: [
          'Indexing: Explicit label selection (.loc[]) vs integer position selection (.iloc[]).',
          'Missing Data: Inspecting nulls with .isna().sum() and imputing via median/group averages.',
          'GroupBy & Quantiles: Computing group-level statistics with df.groupby("dept")["score"].quantile(0.9).',
        ],
        codeExample: `import pandas as pd

df = pd.DataFrame({
    "track": ["Frontend", "Frontend", "DBMS", "DBMS", "Java"],
    "score": [84, 92, 79, 95, 88]
})

summary = df.groupby("track")["score"].agg(
    mean_score="mean",
    p75_score=lambda s: s.quantile(0.75)
)
print(summary)`,
        bestPractices: [
          'Avoid chained indexing like df[df["a"] > 1]["b"] = 2; always use df.loc[df["a"] > 1, "b"] = 2 to prevent SettingWithCopyWarning.',
        ],
        vivaQuestions: [
          {
            q: 'How does df.quantile() differ from np.quantile() regarding missing values?',
            a: 'Pandas df.quantile() automatically excludes NaN values by default, whereas np.quantile() returns NaN unless np.nanquantile() is used.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai-ml-foundations',
    title: 'Applied Machine Learning & GenAI Systems',
    category: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    durationWeeks: 8,
    queryTopic: 'machine-learning-llm-apps',
    tagline: 'Supervised Models, Evaluation Metrics, Embeddings, Vector Search & RAG Pipelines',
    description:
      'Bridge classical machine learning and modern Generative AI: build validated ML pipelines, evaluate imbalanced classifiers, and architect Retrieval-Augmented Generation (RAG) apps.',
    prerequisites: ['Python (NumPy & Pandas)', 'Linear Algebra & Probability Basics'],
    careerOutcomes: ['AI/ML Engineer', 'Applied GenAI Developer', 'Data Scientist'],
    milestones: [
      {
        id: 'ai-1',
        title: 'Supervised Learning, Validation & Evaluation Metrics',
        hours: 10,
        level: 'Core Foundation',
        summary:
          'Train generalizable predictive models and select metrics aligned with real business costs.',
        deepDive:
          'A model that memorizes training noise suffers from high variance (overfitting), while an overly simplistic model suffers from high bias (underfitting). Stratified K-Fold cross-validation and precision/recall trade-offs ensure reliable real-world generalization.',
        concepts: [
          'Data Leakage Prevention: Fitting scalers/encoders strictly on training splits via sklearn.pipeline.Pipeline.',
          'Classification Metrics: Precision (avoiding false alarms), Recall (catching true positives), F1-Score, and PR-AUC.',
          'Regularization: L1 (Lasso) for feature selection and L2 (Ridge) for shrinking large weights.',
        ],
        codeExample: `from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

clf = Pipeline([
    ("scaler", StandardScaler()),
    ("model", LogisticRegression(class_weight="balanced"))
])`,
        bestPractices: [
          'Never fit a StandardScaler or imputer on the full dataset before train_test_split—that leaks test distribution statistics.',
        ],
        vivaQuestions: [
          {
            q: 'When should you prioritize Recall over Precision?',
            a: 'In high-stakes detection tasks like medical disease screening or fraud alerts, where missing a true positive is far costlier than investigating a false positive.',
          },
        ],
      },
      {
        id: 'ai-2',
        title: 'Embeddings, Vector Databases & RAG Architecture',
        hours: 10,
        level: 'Advanced',
        summary:
          'Ground Large Language Models on private knowledge bases with semantic retrieval and verifiable citations.',
        deepDive:
          'Retrieval-Augmented Generation (RAG) eliminates the need to retrain LLMs on private data by indexing chunked documents as dense vector embeddings and injecting the top-k relevant passages into the prompt at query time.',
        concepts: [
          'Chunking Strategies: Recursive character splitting with 10–15% overlap to preserve cross-boundary context.',
          'Vector Similarity: Cosine similarity and HNSW approximate nearest neighbor indexing.',
          'Hybrid Search & Re-ranking: Combining dense semantic vectors with BM25 keyword search for exact identifier matching.',
        ],
        codeExample: `// Production RAG Pipeline Stages
// 1. Ingest: Parse PDF/Docs -> Split into overlapping chunks
// 2. Index: Generate dense embeddings -> Store in Vector DB + metadata
// 3. Query: Embed user question -> Hybrid retrieve top-k chunks
// 4. Generate: Prompt LLM with retrieved context + inline citations`,
        bestPractices: [
          'Always attach source metadata (document title, page number, section) to every vector chunk so responses can cite verifiable sources.',
        ],
        vivaQuestions: [
          {
            q: 'Why is chunk overlap important when indexing documents for RAG?',
            a: 'Overlap ensures sentences or concepts split across chunk boundaries remain intact in at least one chunk, preventing retrieval blind spots.',
          },
        ],
      },
    ],
  },
];
