const BASE_URL = import.meta.env.VITE_GITHUB_API_URL || 'https://api.github.com';

export const CURATED_REPOS_BY_TRACK = {
  'frontend-architect': [
    {
      id: 'curated-fe-1',
      full_name: 'facebook/react',
      owner: { login: 'facebook', avatar_url: 'https://avatars.githubusercontent.com/u/69631?v=4' },
      description: 'The official library for web and native user interfaces—core source code, concurrent rendering, and Hooks architecture.',
      stargazers_count: 233000,
      forks_count: 47800,
      language: 'JavaScript',
      topics: ['react', 'ui', 'frontend', 'hooks', 'virtual-dom'],
      html_url: 'https://github.com/facebook/react',
      whyRecommended: 'Essential reference for React component architecture, Hooks lifecycle, and reconciliation.',
    },
    {
      id: 'curated-fe-2',
      full_name: 'kamranahmedse/developer-roadmap',
      owner: { login: 'kamranahmedse', avatar_url: 'https://avatars.githubusercontent.com/u/4921183?v=4' },
      description: 'Interactive roadmaps, guides, and educational content to help developers grow in Frontend, Full-Stack, and DevOps careers.',
      stargazers_count: 312000,
      forks_count: 40600,
      language: 'TypeScript',
      topics: ['roadmap', 'frontend', 'web-development', 'career-guide'],
      html_url: 'https://github.com/kamranahmedse/developer-roadmap',
      whyRecommended: 'Industry-standard visual learning paths matching PathPilot’s milestone structure.',
    },
    {
      id: 'curated-fe-3',
      full_name: 'vitejs/vite',
      owner: { login: 'vitejs', avatar_url: 'https://avatars.githubusercontent.com/u/65625612?v=4' },
      description: 'Next-generation frontend tooling with instant ESBuild dev server startup, HMR, and Rollup production bundling.',
      stargazers_count: 71500,
      forks_count: 6500,
      language: 'TypeScript',
      topics: ['vite', 'bundler', 'hmr', 'esmodules'],
      html_url: 'https://github.com/vitejs/vite',
      whyRecommended: 'Powers PathPilot’s fast dev server, environment variables, and code-split production builds.',
    },
  ],
  'dbms-sql': [
    {
      id: 'curated-db-1',
      full_name: 'pingcap/awesome-database-learning',
      owner: { login: 'pingcap', avatar_url: 'https://avatars.githubusercontent.com/u/11855343?v=4' },
      description: 'A curated list of architecture papers, storage engine internals (B+ Trees, LSM), transactions, and distributed SQL courses.',
      stargazers_count: 11400,
      forks_count: 1450,
      language: 'Markdown',
      topics: ['database', 'b-tree', 'transactions', 'sql', 'storage-engine'],
      html_url: 'https://github.com/pingcap/awesome-database-learning',
      whyRecommended: 'Deep dives into B+ Tree indexing, MVCC isolation levels, and ACID recovery logs.',
    },
    {
      id: 'curated-db-2',
      full_name: 'donnemartin/system-design-primer',
      owner: { login: 'donnemartin', avatar_url: 'https://avatars.githubusercontent.com/u/5458997?v=4' },
      description: 'Learn how to design large-scale systems—covering RDBMS scaling, sharding, replication, indexing, and SQL vs NoSQL trade-offs.',
      stargazers_count: 291000,
      forks_count: 48500,
      language: 'Python',
      topics: ['databases', 'indexing', 'sharding', 'system-design'],
      html_url: 'https://github.com/donnemartin/system-design-primer',
      whyRecommended: 'Clear diagrams explaining database indexing, normalization vs denormalization, and read replicas.',
    },
    {
      id: 'curated-db-3',
      full_name: 'mysql/mysql-server',
      owner: { login: 'mysql', avatar_url: 'https://avatars.githubusercontent.com/u/2452804?v=4' },
      description: 'Official MySQL Server and InnoDB transactional storage engine source repository.',
      stargazers_count: 11200,
      forks_count: 4100,
      language: 'C++',
      topics: ['mysql', 'innodb', 'rdbms', 'sql'],
      html_url: 'https://github.com/mysql/mysql-server',
      whyRecommended: 'Official MySQL codebase implementing stored procedures, triggers, and InnoDB B+ Tree indexes.',
    },
  ],
  'java-backend-systems': [
    {
      id: 'curated-jb-1',
      full_name: 'iluwatar/java-design-patterns',
      owner: { login: 'iluwatar', avatar_url: 'https://avatars.githubusercontent.com/u/582346?v=4' },
      description: 'Design patterns and clean architecture examples implemented in modern Java with detailed UML diagrams and explanations.',
      stargazers_count: 91200,
      forks_count: 26800,
      language: 'Java',
      topics: ['java', 'design-patterns', 'oop', 'collections'],
      html_url: 'https://github.com/iluwatar/java-design-patterns',
      whyRecommended: 'Best-in-class Java repository for mastering OOP, interfaces, and enterprise code structure.',
    },
    {
      id: 'curated-jb-2',
      full_name: 'TheAlgorithms/Java',
      owner: { login: 'TheAlgorithms', avatar_url: 'https://avatars.githubusercontent.com/u/20487725?v=4' },
      description: 'All Data Structures and Algorithms implemented in Java using List, Set, Map, PriorityQueue, and Deque.',
      stargazers_count: 61400,
      forks_count: 19800,
      language: 'Java',
      topics: ['java', 'data-structures', 'algorithms', 'collections-framework'],
      html_url: 'https://github.com/TheAlgorithms/Java',
      whyRecommended: 'Practical coding exam problems demonstrating Java Collections in action.',
    },
    {
      id: 'curated-jb-3',
      full_name: 'spring-projects/spring-boot',
      owner: { login: 'spring-projects', avatar_url: 'https://avatars.githubusercontent.com/u/317776?v=4' },
      description: 'Production-grade stand-alone Spring-based REST APIs and microservices in Java.',
      stargazers_count: 76500,
      forks_count: 41000,
      language: 'Java',
      topics: ['spring-boot', 'java', 'rest-api', 'microservices'],
      html_url: 'https://github.com/spring-projects/spring-boot',
      whyRecommended: 'Next step after mastering Java Collections for building backend REST services.',
    },
  ],
  'data-engineering': [
    {
      id: 'curated-de-1',
      full_name: 'DataTalksClub/data-engineering-zoomcamp',
      owner: { login: 'DataTalksClub', avatar_url: 'https://avatars.githubusercontent.com/u/72699292?v=4' },
      description: 'Complete hands-on Data Engineering syllabus covering Docker, PostgreSQL, Airflow DAGs, BigQuery, Spark, and Kafka streaming.',
      stargazers_count: 31500,
      forks_count: 6700,
      language: 'Jupyter Notebook',
      topics: ['data-engineering', 'spark', 'airflow', 'etl', 'kafka'],
      html_url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp',
      whyRecommended: 'End-to-end projects covering ETL/ELT pipelines, dimensional modeling, and PySpark.',
    },
    {
      id: 'curated-de-2',
      full_name: 'apache/spark',
      owner: { login: 'apache', avatar_url: 'https://avatars.githubusercontent.com/u/47359?v=4' },
      description: 'Apache Spark — Unified analytics engine for large-scale distributed data processing, Spark SQL, and PySpark.',
      stargazers_count: 40800,
      forks_count: 28400,
      language: 'Scala',
      topics: ['apache-spark', 'pyspark', 'big-data', 'distributed-computing'],
      html_url: 'https://github.com/apache/spark',
      whyRecommended: 'Core distributed processing engine covered in Module 2 of Data Engineering.',
    },
    {
      id: 'curated-de-3',
      full_name: 'igorbarinov/awesome-data-engineering',
      owner: { login: 'igorbarinov', avatar_url: 'https://avatars.githubusercontent.com/u/424628?v=4' },
      description: 'Curated directory of data warehouses, lakehouse formats (Iceberg, Delta), orchestration tools, and ETL frameworks.',
      stargazers_count: 8900,
      forks_count: 1950,
      language: 'Markdown',
      topics: ['awesome', 'data-warehouse', 'snowflake', 'redshift', 'hdfs'],
      html_url: 'https://github.com/igorbarinov/awesome-data-engineering',
      whyRecommended: 'Quick ecosystem reference comparing Snowflake, Redshift, BigQuery, and HDFS.',
    },
  ],
  'python-data-science': [
    {
      id: 'curated-py-1',
      full_name: 'pandas-dev/pandas',
      owner: { login: 'pandas-dev', avatar_url: 'https://avatars.githubusercontent.com/u/21206976?v=4' },
      description: 'Flexible and powerful data analysis and manipulation library for Python, providing labeled DataFrames and quantile tools.',
      stargazers_count: 45100,
      forks_count: 18400,
      language: 'Python',
      topics: ['pandas', 'data-analysis', 'dataframe', 'python'],
      html_url: 'https://github.com/pandas-dev/pandas',
      whyRecommended: 'Official Pandas repository for DataFrame wrangling, GroupBy, and statistical quantiles.',
    },
    {
      id: 'curated-py-2',
      full_name: 'numpy/numpy',
      owner: { login: 'numpy', avatar_url: 'https://avatars.githubusercontent.com/u/288276?v=4' },
      description: 'The fundamental package for scientific computing with Python—vectorized ndarrays, broadcasting, and percentile statistics.',
      stargazers_count: 29200,
      forks_count: 10600,
      language: 'Python',
      topics: ['numpy', 'scientific-computing', 'linear-algebra', 'statistics'],
      html_url: 'https://github.com/numpy/numpy',
      whyRecommended: 'Core numerical computing library behind Pandas, SciPy, and Scikit-Learn.',
    },
    {
      id: 'curated-py-3',
      full_name: 'jakevdp/PythonDataScienceHandbook',
      owner: { login: 'jakevdp', avatar_url: 'https://avatars.githubusercontent.com/u/781659?v=4' },
      description: 'Full Jupyter Notebook repository for the Python Data Science Handbook covering NumPy, Pandas, Matplotlib, and Scikit-Learn.',
      stargazers_count: 44300,
      forks_count: 18100,
      language: 'Jupyter Notebook',
      topics: ['data-science', 'numpy', 'pandas', 'jupyter'],
      html_url: 'https://github.com/jakevdp/PythonDataScienceHandbook',
      whyRecommended: 'Interactive runnable notebooks for every NumPy and Pandas concept.',
    },
  ],
  'ai-ml-foundations': [
    {
      id: 'curated-ai-1',
      full_name: 'microsoft/generative-ai-for-beginners',
      owner: { login: 'microsoft', avatar_url: 'https://avatars.githubusercontent.com/u/6154722?v=4' },
      description: '21-lesson hands-on curriculum teaching LLMs, prompt engineering, embeddings, vector databases, and RAG applications.',
      stargazers_count: 78400,
      forks_count: 40200,
      language: 'Jupyter Notebook',
      topics: ['generative-ai', 'rag', 'embeddings', 'llm', 'python'],
      html_url: 'https://github.com/microsoft/generative-ai-for-beginners',
      whyRecommended: 'Step-by-step code labs covering RAG pipelines and vector similarity search.',
    },
    {
      id: 'curated-ai-2',
      full_name: 'scikit-learn/scikit-learn',
      owner: { login: 'scikit-learn', avatar_url: 'https://avatars.githubusercontent.com/u/365630?v=4' },
      description: 'Machine learning in Python—classification, regression, clustering, model validation pipelines, and evaluation metrics.',
      stargazers_count: 61800,
      forks_count: 25700,
      language: 'Python',
      topics: ['machine-learning', 'scikit-learn', 'classification', 'python'],
      html_url: 'https://github.com/scikit-learn/scikit-learn',
      whyRecommended: 'Gold-standard Python library for supervised ML pipelines and cross-validation.',
    },
    {
      id: 'curated-ai-3',
      full_name: 'NirDiamant/RAG_Techniques',
      owner: { login: 'NirDiamant', avatar_url: 'https://avatars.githubusercontent.com/u/28316913?v=4' },
      description: 'Advanced Retrieval-Augmented Generation implementations: semantic chunking, hybrid BM25+vector search, and re-ranking.',
      stargazers_count: 15800,
      forks_count: 1620,
      language: 'Jupyter Notebook',
      topics: ['rag', 'vector-database', 'hybrid-search', 'llm'],
      html_url: 'https://github.com/NirDiamant/RAG_Techniques',
      whyRecommended: 'Directly illustrates chunking, embeddings, and hallucination reduction from Module 2.',
    },
  ],
};

export async function fetchTopicRepositories(query, page = 1, retries = 2) {
  const safeQuery = query?.trim() || 'react';
  const url = `${BASE_URL}/search/repositories?q=${encodeURIComponent(
    safeQuery
  )}&sort=stars&order=desc&per_page=6&page=${page}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      });

      if (!response.ok) {
        throw new Error(`GitHub API error (${response.status})`);
      }

      const data = await response.json();
      return {
        items: data.items || [],
        totalCount: Math.min(data.total_count || 0, 60),
      };
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
}
