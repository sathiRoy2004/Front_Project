import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Globe,
  Heart,
  Sparkles,
  Star,
} from 'lucide-react';
import { getFavorites, addFavorite, removeFavorite } from '../utils/storage';

export default function SpotlightCard({ movies, onSelectMovie }) {
  const [index, setIndex] = useState(0);
  const [favorites, setFavorites] = useState(() => getFavorites());
  const current = movies[index] || null;

  useEffect(() => {
    const syncFavorites = () => setFavorites(getFavorites());
    window.addEventListener('favoritesUpdated', syncFavorites);
    return () => window.removeEventListener('favoritesUpdated', syncFavorites);
  }, []);

  useEffect(() => {
    if (onSelectMovie && current) {
      onSelectMovie(current);
    }
  }, [current, onSelectMovie]);

  if (!current) return null;

  const favorite = favorites.some((item) => item.imdbID === current.imdbID);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % movies.length);
  };

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(current.imdbID);
    } else {
      addFavorite(current);
    }
    setFavorites(getFavorites());
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const paddedIndex = String(index + 1).padStart(2, '0');
  const paddedTotal = String(movies.length).padStart(2, '0');

  return (
    <section className="spotlight-section" aria-label="Curator spotlight">
      <div className="spotlight-card glass-panel">
        {current.Poster && current.Poster !== 'N/A' && (
          <div
            className="spotlight-aura"
            aria-hidden="true"
            style={{ backgroundImage: `url("${current.Poster}")` }}
          />
        )}

        <div className="spotlight-media">
          {current.Poster && current.Poster !== 'N/A' ? (
            <img src={current.Poster} alt={`${current.Title} poster`} />
          ) : (
            <div className="no-poster">
              <Film size={28} strokeWidth={1.6} />
            </div>
          )}
        </div>

        <div className="spotlight-body">
          <div className="spotlight-top-row">
            <span className="spotlight-kicker">
              <Sparkles size={13} />
              <span>Curator&apos;s Spotlight</span>
            </span>

            <div className="spotlight-switcher">
              <div className="spotlight-dots" role="tablist" aria-label="Spotlight slides">
                {movies.map((m, idx) => (
                  <button
                    key={m.imdbID}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    aria-label={`Spotlight ${idx + 1}: ${m.Title}`}
                    className={`spotlight-dot ${idx === index ? 'active' : ''}`}
                    onClick={() => setIndex(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="spotlight-nav-btn"
                onClick={handlePrev}
                aria-label="Previous spotlight film"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="spotlight-index">
                {paddedIndex} / {paddedTotal}
              </span>
              <button
                type="button"
                className="spotlight-nav-btn"
                onClick={handleNext}
                aria-label="Next spotlight film"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <h2 className="spotlight-title">{current.Title}</h2>

          <div className="spotlight-meta-line">
            <span>
              <Star size={14} fill="currentColor" style={{ color: 'var(--star-color)' }} />
              <strong>{current.imdbRating}</strong> IMDb
            </span>
            <span>{current.Year}</span>
            <span>
              <Clock size={13} />
              {current.Runtime}
            </span>
            <span>
              <Globe size={13} />
              {current.Language}
            </span>
            <span>{current.Genre}</span>
          </div>

          <p className="spotlight-plot">{current.Plot}</p>

          <p className="spotlight-credit">
            Directed by <strong>{current.Director}</strong> · Starring {current.Actors}
          </p>

          {current.Awards && current.Awards !== 'N/A' && (
            <p className="spotlight-award">
              <Award size={13} />
              <span>{current.Awards}</span>
            </p>
          )}

          <div className="spotlight-actions">
            <Link to={`/movie/${current.imdbID}`} className="btn-primary">
              <span>Read Full Dossier</span>
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              className={`btn-glass-secondary ${favorite ? 'active' : ''}`}
              onClick={toggleFavorite}
            >
              <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
              <span>{favorite ? 'In Favorites' : 'Add to Favorites'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
