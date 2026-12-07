import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Edit3,
  Film,
  Heart,
  Save,
  Share2,
  Star,
} from 'lucide-react';
import { getMovieDetails, getRelatedMovies } from '../api';
import {
  isFavorite,
  addFavorite,
  removeFavorite,
  addToHistory,
  getMovieNote,
  saveMovieNote,
} from '../utils/storage';
import Loading from '../components/Loading';
import MovieCard from '../components/MovieCard';
import QuickPreviewModal from '../components/QuickPreviewModal';

export default function MovieDetails() {
  const { imdbId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [previewMovie, setPreviewMovie] = useState(null);

  const [personalNote, setPersonalNote] = useState('');
  const [personalRating, setPersonalRating] = useState(0);
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      setPosterError(false);
      setCopiedLink(false);

      try {
        const data = await getMovieDetails(imdbId);

        if (data && data.Response === 'True') {
          setMovie(data);
          setFavorite(isFavorite(data.imdbID));

          const savedNote = getMovieNote(data.imdbID);
          setPersonalNote(savedNote.text);
          setPersonalRating(savedNote.rating);

          addToHistory(data);
        } else {
          setError(data?.Error || 'Movie not found.');
        }
      } catch {
        setError('Failed to fetch movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [imdbId]);

  const relatedMovies = useMemo(() => getRelatedMovies(movie, 4), [movie]);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(movie.imdbID);
      setFavorite(false);
    } else {
      addFavorite({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
        Type: movie.Type,
      });
      setFavorite(true);
    }

    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleSaveNote = () => {
    saveMovieNote(movie.imdbID, { rating: personalRating, text: personalNote });
    setIsEditingNote(false);
  };

  const handleRating = (rating) => {
    setPersonalRating(rating);
    saveMovieNote(movie.imdbID, { rating, text: personalNote });
  };

  if (loading) {
    return (
      <div className="movie-details-page">
        <Loading count={4} />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="empty-state" style={{ marginTop: '4rem' }}>
        <h3>Unable to Load Title</h3>
        <p>{error}</p>
        <button type="button" className="btn-primary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !posterError;
  const genres = (movie.Genre || '')
    .split(',')
    .map((g) => g.trim())
    .filter((g) => g && g !== 'N/A');

  return (
    <div className="movie-details-page">
      {hasPoster && (
        <div
          className="details-backdrop-aura"
          aria-hidden="true"
          style={{ backgroundImage: `url("${movie.Poster}")` }}
        />
      )}

      <Link
        to="/"
        onClick={(e) => {
          e.preventDefault();
          navigate(-1);
        }}
        className="back-link"
      >
        <ArrowLeft size={16} />
        <span>Back to results</span>
      </Link>

      <div className="details-grid">
        <div className="details-poster-container">
          <div className="details-poster-frame">
            {hasPoster ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="details-poster"
                onError={() => setPosterError(true)}
              />
            ) : (
              <div className="details-poster no-poster" style={{ aspectRatio: '2 / 3' }}>
                <Film size={40} strokeWidth={1.5} />
                <span>No Poster Available</span>
              </div>
            )}
          </div>
        </div>

        <div className="details-content">
          <div className="details-header">
            <span className="mono-label details-dossier-id">
              Archive Dossier · {movie.imdbID.toUpperCase()} ·{' '}
              {movie.Type === 'series' ? 'Series' : 'Feature Film'}
            </span>

            <h1 className="details-title">{movie.Title}</h1>

            <div className="details-meta">
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="meta-tag">{movie.Rated}</span>
              )}
              <span className="meta-pill">
                <Calendar size={14} />
                <span>{movie.Year}</span>
              </span>
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="meta-pill">
                  <Clock size={14} />
                  <span>{movie.Runtime}</span>
                </span>
              )}
              {genres.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className="meta-pill meta-pill-link"
                  onClick={() => navigate(`/?query=${encodeURIComponent(genre)}`)}
                  title={`Explore ${genre} titles`}
                >
                  {genre}
                </button>
              ))}
            </div>

            <div className="details-actions">
              <button
                type="button"
                className={`btn-favorite-lg ${favorite ? 'active' : ''}`}
                onClick={toggleFavorite}
              >
                <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
                <span>{favorite ? 'Saved in Favorites' : 'Add to Favorites'}</span>
              </button>

              <button
                type="button"
                className="btn-glass-secondary"
                onClick={handleShare}
              >
                {copiedLink ? <Check size={16} /> : <Share2 size={16} />}
                <span>{copiedLink ? 'Dossier Link Copied' : 'Share Dossier'}</span>
              </button>
            </div>
          </div>

          <div className="details-section-card glass-panel">
            <h3>Synopsis</h3>
            <p className="plot-text">
              {movie.Plot !== 'N/A' ? movie.Plot : 'No plot summary available for this title.'}
            </p>
          </div>

          <div className="details-section-card glass-panel">
            <div className="note-header">
              <h3>Screening Notes</h3>
              {!isEditingNote ? (
                <button
                  type="button"
                  className="note-action-btn"
                  onClick={() => setIsEditingNote(true)}
                >
                  <Edit3 size={15} />
                  <span>Edit</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="note-action-btn save"
                  onClick={handleSaveNote}
                >
                  <Save size={15} />
                  <span>Save</span>
                </button>
              )}
            </div>

            <div className="star-row" role="group" aria-label="Personal star rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${star <= personalRating ? 'filled' : ''}`}
                  onClick={() => handleRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                >
                  <Star size={22} fill={star <= personalRating ? 'currentColor' : 'none'} />
                </button>
              ))}
              {personalRating > 0 && (
                <span className="star-caption">{personalRating} / 5</span>
              )}
            </div>

            {isEditingNote ? (
              <textarea
                className="note-textarea"
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder="Write your private thoughts or review here..."
              />
            ) : (
              <p className={`note-display ${personalNote ? 'has-text' : 'empty'}`}>
                {personalNote || "You haven't added screening notes for this title yet."}
              </p>
            )}
          </div>

          {((movie.Ratings && movie.Ratings.length > 0) ||
            (movie.imdbRating && movie.imdbRating !== 'N/A')) && (
            <div className="ratings-grid">
              {movie.Ratings && movie.Ratings.length > 0 ? (
                movie.Ratings.map((rating, index) => (
                  <div key={index} className="rating-card glass-panel">
                    <div className="rating-source">{rating.Source}</div>
                    <div className="rating-value">{rating.Value}</div>
                  </div>
                ))
              ) : (
                <div className="rating-card glass-panel">
                  <div className="rating-source">IMDb Rating</div>
                  <div className="rating-value">{movie.imdbRating} / 10</div>
                </div>
              )}
            </div>
          )}

          <div className="info-grid glass-panel">
            <div className="info-group">
              <div className="info-label">Director</div>
              <div className="info-value">{movie.Director}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Writers</div>
              <div className="info-value">{movie.Writer}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Cast</div>
              <div className="info-value">{movie.Actors}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Language</div>
              <div className="info-value">{movie.Language}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Country</div>
              <div className="info-value">{movie.Country}</div>
            </div>

            <div className="info-group">
              <div className="info-label">Awards</div>
              <div className="info-value">
                {movie.Awards !== 'N/A' ? movie.Awards : 'None recorded'}
              </div>
            </div>

            {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
              <div className="info-group">
                <div className="info-label">Box Office</div>
                <div className="info-value">{movie.BoxOffice}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {relatedMovies.length > 0 && (
        <section className="related-section" aria-label="Related titles">
          <div className="related-header">
            <div>
              <span className="mono-label">Double Feature Pairing</span>
              <h2>More Like This</h2>
            </div>
            <span className="results-count-pill">{relatedMovies.length} recommendations</span>
          </div>

          <div className="movie-grid">
            {relatedMovies.map((item) => (
              <MovieCard
                key={item.imdbID}
                movie={item}
                onQuickPreview={setPreviewMovie}
              />
            ))}
          </div>
        </section>
      )}

      <QuickPreviewModal movie={previewMovie} onClose={() => setPreviewMovie(null)} />
    </div>
  );
}
