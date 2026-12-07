import { useState, useEffect, useMemo } from 'react';
import { ArrowUpDown, ChevronDown, Search, Trash2 } from 'lucide-react';
import { getFavorites, saveFavorites } from '../utils/storage';
import MovieCard from '../components/MovieCard';
import EmptyState from '../components/EmptyState';
import QuickPreviewModal from '../components/QuickPreviewModal';

const parseYear = (yearStr = '') => {
  const match = String(yearStr).match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
};

export default function Favorites() {
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [confirmClear, setConfirmClear] = useState(false);
  const [previewMovie, setPreviewMovie] = useState(null);

  useEffect(() => {
    const handleFavoritesUpdate = () => {
      setFavorites(getFavorites());
    };

    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
    };
  }, []);

  const filteredFavorites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? favorites.filter((movie) => movie.Title.toLowerCase().includes(q))
      : [...favorites];

    if (sortBy === 'title') {
      list.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => parseYear(b.Year) - parseYear(a.Year));
    } else {
      list.reverse();
    }

    return list;
  }, [favorites, searchQuery, sortBy]);

  const handleClearAll = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    saveFavorites([]);
    setFavorites([]);
    setConfirmClear(false);
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const filmsCount = favorites.filter((m) => m.Type === 'movie').length;
  const seriesCount = favorites.filter((m) => m.Type === 'series').length;

  return (
    <div className="favorites-page">
      <div className="page-header">
        <div>
          <span className="mono-label">Personal Screening List</span>
          <div className="page-title-row">
            <h1>My Favorites</h1>
          </div>
          <p className="page-subtitle">
            Your saved films and series, ready for your next double feature.
          </p>
        </div>

        {favorites.length > 0 && (
          <span className="results-count-pill">
            {filmsCount} {filmsCount === 1 ? 'film' : 'films'} · {seriesCount} series
          </span>
        )}
      </div>

      {favorites.length > 0 && (
        <div className="favorites-toolbar glass-panel">
          <div className="favorites-search-wrap">
            <Search size={15} className="favorites-search-icon" />
            <input
              type="text"
              className="favorites-search-input"
              placeholder="Filter saved titles..."
              aria-label="Filter saved titles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="toolbar-right">
            <div className="sort-select-wrap">
              <ArrowUpDown size={14} className="sort-select-icon" />
              <select
                className="sort-select"
                aria-label="Sort favorites"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">Recently Saved</option>
                <option value="title">Title (A–Z)</option>
                <option value="newest">Newest Year</option>
              </select>
              <ChevronDown size={14} className="sort-chevron" />
            </div>

            <button
              type="button"
              className="btn-ghost-danger"
              onClick={handleClearAll}
              onBlur={() => setConfirmClear(false)}
            >
              <Trash2 size={14} />
              <span>{confirmClear ? 'Confirm Clear All' : 'Clear All'}</span>
            </button>
          </div>
        </div>
      )}

      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          message="Start exploring the archive and save the titles you want to revisit."
          actionText="Explore Archive"
          actionLink="/"
        />
      ) : filteredFavorites.length === 0 ? (
        <EmptyState
          title="No saved matches"
          message={`No titles in your watchlist match "${searchQuery}".`}
          actionText="Clear Filter"
          onActionClick={() => setSearchQuery('')}
        />
      ) : (
        <div className="movie-grid">
          {filteredFavorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onQuickPreview={setPreviewMovie}
            />
          ))}
        </div>
      )}

      <QuickPreviewModal movie={previewMovie} onClose={() => setPreviewMovie(null)} />
    </div>
  );
}
