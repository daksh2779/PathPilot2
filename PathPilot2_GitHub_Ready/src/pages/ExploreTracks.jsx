import { useState, useMemo, useRef, useEffect } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { useDebounce } from '../hooks/useDebounce';
import { TrackCard } from '../components/roadmap/TrackCard';

export default function ExploreTracks() {
  const { tracks, completedMilestones } = useRoadmap();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const searchInputRef = useRef(null);

  const debouncedSearch = useDebounce(search, 300);

  // Press '/' to focus search bar (useRef + useEffect - Lectures 31-36)
  useEffect(() => {
    const handleShortcut = (e) => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(tracks.map((t) => t.category))],
    [tracks]
  );

  // Memoized search, filter, and sort pipeline (Lectures 31-36, 61-66)
  const filteredTracks = useMemo(() => {
    return tracks
      .filter((track) => {
        const matchesCategory = category === 'All' || track.category === category;
        const term = debouncedSearch.toLowerCase();
        const matchesQuery =
          !term ||
          track.title.toLowerCase().includes(term) ||
          track.description.toLowerCase().includes(term);
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'duration-asc') return a.durationWeeks - b.durationWeeks;
        if (sortBy === 'duration-desc') return b.durationWeeks - a.durationWeeks;
        return 0;
      });
  }, [tracks, category, debouncedSearch, sortBy]);

  return (
    <section aria-labelledby="explore-heading">
      <div style={{ marginBottom: '1.25rem' }}>
        <h1 id="explore-heading">Explore Learning Roadmaps</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Filter by domain, sort by duration, or press <kbd>/</kbd> to search tracks.
        </p>
      </div>

      <div className="toolbar">
        <input
          ref={searchInputRef}
          type="search"
          className="toolbar-input"
          placeholder="Search roadmaps (e.g. React, Spark, Java)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search roadmaps"
        />

        <select
          className="toolbar-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="toolbar-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort roadmaps"
        >
          <option value="default">Sort: Featured</option>
          <option value="duration-asc">Duration: Shortest First</option>
          <option value="duration-desc">Duration: Longest First</option>
        </select>
      </div>

      {filteredTracks.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <h3>No matching roadmaps found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Try clearing your search filter or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid-cards">
          {filteredTracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              completedIds={completedMilestones}
            />
          ))}
        </div>
      )}
    </section>
  );
}
