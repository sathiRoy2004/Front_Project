import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, Film, Heart, Star, X } from 'lucide-react';
import { getFavorites, addFavorite, removeFavorite } from '../utils/storage';

export default function QuickPreviewModal({ movie, onClose }) {
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [failedPosterId, setFailedPosterId] = useState(null);

  useEffect(() => {
    const syncFavorites = () => setFavorites(getFavorites());
    window.addEventListener('favoritesUpdated', syncFavorites);
    return () => window.removeEventListener('favoritesUpdated', syncFavorites);
  }, []);

  useEffect(() => {
    if (!movie) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movie, onClose]);

  if (!movie) return null;

  const favorite = favorites.some((item) => item.imdbID === movie.imdbID);
  const imgError = failedPosterId === movie.imdbID;

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
    setFavorites(getFavorites());
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !imgError;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick preview for ${movie.Title}`}
      onClick={onClose}
    >
      <div className="modal-glass" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          <X size={17} />
        </button>

        <div className="modal-layout">
          <div>
            {hasPoster ? (
              <img
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                className="modal-poster"
                onError={() => setFailedPosterId(movie.imdbID)}
              />
            ) : (
              <div className="modal-poster no-poster">
                <Film size={32} strokeWidth={1.6} />
                <span>No Poster</span>
              </div>
            )}
          </div>

          <div className="modal-body">
            <span className="mono-label">
              Archive Dossier · {movie.imdbID.toUpperCase()}
            </span>

            <h2 className="modal-title">{movie.Title}</h2>

            <div className="details-meta">
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="meta-tag">{movie.Rated}</span>
              )}
              <span className="meta-pill">
                <Calendar size={13} />
                <span>{movie.Year}</span>
              </span>
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="meta-pill">
                  <Clock size={13} />
                  <span>{movie.Runtime}</span>
                </span>
              )}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="meta-pill">
                  <Star size={13} fill="currentColor" style={{ color: 'var(--star-color)' }} />
                  <span>{movie.imdbRating} / 10</span>
                </span>
              )}
            </div>

            <p className="modal-plot">
              {movie.Plot && movie.Plot !== 'N/A'
                ? movie.Plot
                : 'Open the full dossier to explore complete cast, reviews, and personal watchlist notes.'}
            </p>

            {(movie.Director || movie.Actors || movie.Genre) && (
              <div className="modal-credits">
                {movie.Genre && (
                  <div>
                    <strong>Genre:</strong> {movie.Genre}
                  </div>
                )}
                {movie.Director && movie.Director !== 'Unknown' && (
                  <div>
                    <strong>Director:</strong> {movie.Director}
                  </div>
                )}
                {movie.Actors && (
                  <div>
                    <strong>Starring:</strong> {movie.Actors}
                  </div>
                )}
              </div>
            )}

            <div className="spotlight-actions">
              <Link to={`/movie/${movie.imdbID}`} className="btn-primary" onClick={onClose}>
                <span>Open Full Dossier</span>
                <ArrowUpRight size={16} />
              </Link>
              <button
                type="button"
                className={`btn-glass-secondary ${favorite ? 'active' : ''}`}
                onClick={toggleFavorite}
              >
                <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
                <span>{favorite ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
