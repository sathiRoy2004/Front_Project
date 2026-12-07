import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Film, GitCompareArrows, Star, Trash2, X } from 'lucide-react';

const parseRatingNum = (val) => {
  const num = parseFloat(val);
  return Number.isNaN(num) ? 0 : num;
};

export default function CompareModal({
  movies,
  isOpen,
  onClose,
  onRemove,
  onClear,
}) {
  const [failedIds, setFailedIds] = useState({});

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !movies || movies.length === 0) return null;

  const highestRating = Math.max(...movies.map((m) => parseRatingNum(m.imdbRating)));

  const rows = [
    { label: 'Release Year', render: (m) => m.Year || 'N/A' },
    { label: 'Format', render: (m) => (m.Type === 'series' ? 'Series' : 'Feature Film') },
    { label: 'Runtime', render: (m) => m.Runtime || 'N/A' },
    { label: 'Certification', render: (m) => (m.Rated && m.Rated !== 'N/A' ? m.Rated : 'Unrated') },
    { label: 'Genre', render: (m) => m.Genre || 'N/A' },
    { label: 'Language', render: (m) => m.Language || 'N/A' },
    { label: 'Country', render: (m) => m.Country || 'N/A' },
    { label: 'Director', render: (m) => (m.Director && m.Director !== 'Unknown' ? m.Director : 'N/A') },
    { label: 'Principal Cast', render: (m) => m.Actors || 'N/A' },
    { label: 'Recognition', render: (m) => (m.Awards && m.Awards !== 'N/A' ? m.Awards : '—') },
    { label: 'Box Office', render: (m) => (m.BoxOffice && m.BoxOffice !== 'N/A' ? m.BoxOffice : '—') },
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Compare selected titles"
      onClick={onClose}
    >
      <div className="modal-glass compare-modal-glass" onClick={(e) => e.stopPropagation()}>
        <div className="compare-modal-header">
          <div>
            <span className="mono-label">Side-by-Side Ledger</span>
            <h2 className="compare-modal-title">
              <GitCompareArrows size={20} />
              <span>Title Comparison ({movies.length}/3)</span>
            </h2>
          </div>

          <div className="compare-modal-header-actions">
            <button
              type="button"
              className="btn-ghost-danger"
              onClick={() => {
                onClear();
                onClose();
              }}
            >
              <Trash2 size={14} />
              <span>Clear All</span>
            </button>

            <button
              type="button"
              className="modal-close compare-close-static"
              onClick={onClose}
              aria-label="Close comparison"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        <div className="compare-table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th className="compare-attr-col">Specification</th>
                {movies.map((movie) => {
                  const hasPoster =
                    movie.Poster && movie.Poster !== 'N/A' && !failedIds[movie.imdbID];
                  const isTopRated =
                    parseRatingNum(movie.imdbRating) === highestRating && highestRating > 0;

                  return (
                    <th key={movie.imdbID} className="compare-movie-col">
                      <div className="compare-movie-head">
                        <button
                          type="button"
                          className="compare-remove-btn"
                          onClick={() => onRemove(movie.imdbID)}
                          aria-label={`Remove ${movie.Title} from comparison`}
                        >
                          <X size={13} />
                        </button>

                        <div className="compare-poster-wrap">
                          {hasPoster ? (
                            <img
                              src={movie.Poster}
                              alt={movie.Title}
                              onError={() =>
                                setFailedIds((prev) => ({ ...prev, [movie.imdbID]: true }))
                              }
                            />
                          ) : (
                            <div className="no-poster">
                              <Film size={20} />
                            </div>
                          )}
                        </div>

                        <div className="compare-head-info">
                          <Link
                            to={`/movie/${movie.imdbID}`}
                            className="compare-head-title"
                            onClick={onClose}
                          >
                            {movie.Title}
                          </Link>

                          <div className={`compare-rating-chip ${isTopRated ? 'top' : ''}`}>
                            <Star size={12} fill="currentColor" />
                            <span>{movie.imdbRating || 'N/A'} IMDb</span>
                            {isTopRated && movies.length > 1 && (
                              <span className="compare-top-tag">Highest</span>
                            )}
                          </div>

                          <Link
                            to={`/movie/${movie.imdbID}`}
                            className="compare-dossier-link"
                            onClick={onClose}
                          >
                            <span>Full Dossier</span>
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="compare-attr-label">{row.label}</td>
                  {movies.map((movie) => (
                    <td key={movie.imdbID} className="compare-attr-value">
                      {row.render(movie)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
