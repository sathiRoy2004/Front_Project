import { Link } from 'react-router-dom';
import { Check, Eye, Film, GitCompareArrows, Heart, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { isFavorite, addFavorite, removeFavorite } from '../utils/storage';

export default function MovieCard({
  movie,
  onQuickPreview,
  onToggleCompare,
  isCompared = false,
  compareDisabled = false,
}) {
  const [favorite, setFavorite] = useState(() => isFavorite(movie.imdbID));
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const syncFavorite = () => setFavorite(isFavorite(movie.imdbID));
    window.addEventListener('favoritesUpdated', syncFavorite);
    return () => window.removeEventListener('favoritesUpdated', syncFavorite);
  }, [movie.imdbID]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (favorite) {
      removeFavorite(movie.imdbID);
      setFavorite(false);
    } else {
      addFavorite(movie);
      setFavorite(true);
    }

    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const handlePreview = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickPreview) {
      onQuickPreview(movie);
    }
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleCompare) {
      onToggleCompare(movie);
    }
  };

  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !imgError;
  const submeta = movie.Genre || (movie.Director && movie.Director !== 'Unknown' ? movie.Director : '');

  return (
    <Link to={`/movie/${movie.imdbID}`} className={`movie-card ${isCompared ? 'is-compared' : ''}`}>
      <div className="poster-container">
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <div className="card-badge-rating" aria-label={`IMDb rating ${movie.imdbRating}`}>
            <Star size={12} fill="currentColor" />
            <span>{movie.imdbRating}</span>
          </div>
        )}

        <button
          type="button"
          className={`fav-btn ${favorite ? 'active' : ''}`}
          onClick={toggleFavorite}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
        </button>

        {onToggleCompare && (
          <button
            type="button"
            className={`compare-card-btn ${isCompared ? 'active' : ''}`}
            onClick={handleCompare}
            disabled={!isCompared && compareDisabled}
            title={
              isCompared
                ? 'Remove from comparison'
                : compareDisabled
                  ? 'Maximum 3 titles in comparison'
                  : 'Add to side-by-side comparison'
            }
            aria-label={
              isCompared
                ? `Remove ${movie.Title} from comparison`
                : `Compare ${movie.Title}`
            }
          >
            {isCompared ? <Check size={13} /> : <GitCompareArrows size={13} />}
          </button>
        )}

        {onQuickPreview && (
          <button
            type="button"
            className="quick-preview-btn"
            onClick={handlePreview}
            aria-label={`Quick preview ${movie.Title}`}
          >
            <Eye size={13} />
            <span>Quick Look</span>
          </button>
        )}

        {hasPoster ? (
          <>
            <img
              src={movie.Poster}
              alt={`${movie.Title} poster`}
              className="poster-image"
              loading="lazy"
              onError={() => setImgError(true)}
            />
            <div className="poster-scrim" aria-hidden="true" />
          </>
        ) : (
          <div className="no-poster">
            <Film size={28} strokeWidth={1.6} />
            <span>No Poster</span>
          </div>
        )}
      </div>

      <div className="card-content">
        <h3 className="movie-title" title={movie.Title}>
          {movie.Title}
        </h3>
        {submeta && (
          <div className="movie-submeta" title={submeta}>
            {submeta}
          </div>
        )}
        <div className="movie-meta">
          <span className="movie-year-mono">
            {movie.Year}
            {movie.Runtime && movie.Runtime !== 'N/A' ? ` · ${movie.Runtime}` : ''}
          </span>
          <span className="movie-type-pill">{movie.Type}</span>
        </div>
      </div>
    </Link>
  );
}
