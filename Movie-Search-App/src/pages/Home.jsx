import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpDown,
  Bookmark,
  Check,
  ChevronDown,
  Clapperboard,
  Clock,
  Compass,
  Eye,
  Film,
  GitCompareArrows,
  Globe,
  Heart,
  History,
  LayoutGrid,
  List,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import cinemaBackdrop from '../assets/cinema-backdrop.jpg';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import SpotlightCard from '../components/SpotlightCard';
import QuickPreviewModal from '../components/QuickPreviewModal';
import CompareModal from '../components/CompareModal';
import { getHistory, clearHistory, isFavorite, addFavorite, removeFavorite } from '../utils/storage';
import {
  searchMovies,
  getRandomMovieId,
  getSpotlightMovies,
  getCatalogStats,
  getCuratedCollections,
  getAllLanguages,
} from '../api';
import { useDebounce } from '../hooks/useDebounce';

const CATEGORIES = [
  'All',
  'Bollywood',
  'Hollywood',
  'Action',
  'Drama',
  'Comedy',
  'Sci-Fi',
  'Animation',
];

const MEDIA_TYPES = [
  { id: 'all', label: 'All' },
  { id: 'movie', label: 'Films' },
  { id: 'series', label: 'Series' },
];

const ERA_OPTIONS = [
  { id: 'all', label: 'All Eras' },
  { id: '2020s', label: '2020s' },
  { id: '2010s', label: '2010s' },
  { id: '2000s', label: '2000s' },
  { id: 'classic', label: 'Pre-2000' },
];

const RATING_THRESHOLDS = [
  { value: 0, label: 'Any' },
  { value: 7, label: '7.0+' },
  { value: 8, label: '8.0+' },
  { value: 8.5, label: '8.5+' },
];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get('query') || '';
  const initialPage = parseInt(searchParams.get('page'), 10) || 1;
  const initialCategory = searchParams.get('category') || 'All';
  const initialSort = searchParams.get('sort') || 'featured';
  const initialType = searchParams.get('type') || 'all';
  const initialLanguage = searchParams.get('language') || 'all';
  const initialEra = searchParams.get('era') || 'all';
  const initialMinRating = parseFloat(searchParams.get('minRating')) || 0;
  const initialCollection = searchParams.get('collection') || '';

  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 320);

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState(initialSort);
  const [mediaType, setMediaType] = useState(initialType);
  const [language, setLanguage] = useState(initialLanguage);
  const [era, setEra] = useState(initialEra);
  const [minRating, setMinRating] = useState(initialMinRating);
  const [collection, setCollection] = useState(initialCollection);

  const [showFilters, setShowFilters] = useState(
    initialLanguage !== 'all' || initialEra !== 'all' || initialMinRating > 0,
  );
  const [viewMode, setViewMode] = useState(() => localStorage.getItem('cineglass_view') || 'grid');
  const [backdropMode, setBackdropMode] = useState('theatre');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasLiveMatches, setHasLiveMatches] = useState(false);
  const [isDefaultSearch, setIsDefaultSearch] = useState(true);
  const [history, setHistory] = useState(() => getHistory());
  const [previewMovie, setPreviewMovie] = useState(null);
  const [activeSpotlight, setActiveSpotlight] = useState(null);

  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [, setFavTick] = useState(0);

  const spotlightMovies = useMemo(() => getSpotlightMovies(), []);
  const catalogStats = useMemo(() => getCatalogStats(), []);
  const curatedCollections = useMemo(() => getCuratedCollections(), []);
  const availableLanguages = useMemo(() => getAllLanguages(), []);

  const activeCollectionObj = useMemo(
    () => curatedCollections.find((c) => c.id === collection) || null,
    [curatedCollections, collection],
  );

  useEffect(() => {
    const syncFav = () => setFavTick((t) => t + 1);
    window.addEventListener('favoritesUpdated', syncFav);
    return () => window.removeEventListener('favoritesUpdated', syncFav);
  }, []);

  useEffect(() => {
    const handleArchiveFilter = (e) => {
      const nextCategory = e.detail?.category || 'All';
      setQuery('');
      setCategory(nextCategory);
      setMediaType('all');
      setLanguage('all');
      setEra('all');
      setMinRating(0);
      setCollection('');
      setPage(1);
    };

    window.addEventListener('applyArchiveFilter', handleArchiveFilter);
    return () => window.removeEventListener('applyArchiveFilter', handleArchiveFilter);
  }, []);

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set('query', debouncedQuery);
    if (page > 1) params.set('page', page.toString());
    if (category !== 'All') params.set('category', category);
    if (sortBy !== 'featured') params.set('sort', sortBy);
    if (mediaType !== 'all') params.set('type', mediaType);
    if (language !== 'all') params.set('language', language);
    if (era !== 'all') params.set('era', era);
    if (minRating > 0) params.set('minRating', minRating.toString());
    if (collection) params.set('collection', collection);

    setSearchParams(params, { replace: true });
  }, [
    debouncedQuery,
    page,
    category,
    sortBy,
    mediaType,
    language,
    era,
    minRating,
    collection,
    setSearchParams,
  ]);

  useEffect(() => {
    const fetchMovies = async () => {
      const searchQuery = debouncedQuery.trim();
      const isDefault =
        !searchQuery &&
        category === 'All' &&
        sortBy === 'featured' &&
        mediaType === 'all' &&
        language === 'all' &&
        era === 'all' &&
        minRating === 0 &&
        !collection;

      setIsDefaultSearch(isDefault);
      setLoading(true);
      setError('');

      try {
        const data = await searchMovies(searchQuery, page, category, {
          sortBy,
          type: mediaType,
          language,
          era,
          minRating,
          collection,
        });

        if (data && data.Response === 'True') {
          setMovies(data.Search);
          setTotalResults(parseInt(data.totalResults, 10));
          setHasLiveMatches(Boolean(data.hasLiveMatches));
        } else {
          setMovies([]);
          setTotalResults(0);
          setHasLiveMatches(false);
          setError(data ? data.Error || 'No movies found.' : 'No movies found.');
        }
      } catch {
        setMovies([]);
        setTotalResults(0);
        setHasLiveMatches(false);
        setError('Something went wrong while searching. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedQuery, page, category, sortBy, mediaType, language, era, minRating, collection]);

  const scrollToResults = useCallback(() => {
    const resultsEl = document.getElementById('results-section');
    if (resultsEl) {
      window.scrollTo({
        top: resultsEl.offsetTop - 92,
        behavior: 'smooth',
      });
    }
  }, []);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    scrollToResults();
  };

  const resetAllFilters = () => {
    setQuery('');
    setCategory('All');
    setSortBy('featured');
    setMediaType('all');
    setLanguage('all');
    setEra('all');
    setMinRating(0);
    setCollection('');
    setPage(1);
  };

  const handleCollectionSelect = (collectionId) => {
    setQuery('');
    setCategory('All');
    setMediaType('all');
    setLanguage('all');
    setEra('all');
    setMinRating(0);
    setCollection((prev) => (prev === collectionId ? '' : collectionId));
    setPage(1);
    setTimeout(scrollToResults, 60);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    localStorage.setItem('cineglass_view', mode);
  };

  const toggleCompare = (movie) => {
    setCompareList((prev) => {
      const exists = prev.some((m) => m.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((m) => m.imdbID !== movie.imdbID);
      }
      if (prev.length >= 3) return prev;
      return [...prev, movie];
    });
  };

  const toggleFavoriteDirect = (e, movie) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(movie.imdbID)) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const advancedFilterCount =
    (language !== 'all' ? 1 : 0) + (era !== 'all' ? 1 : 0) + (minRating > 0 ? 1 : 0);

  const hasAnyActiveFilter =
    Boolean(debouncedQuery.trim()) ||
    category !== 'All' ||
    mediaType !== 'all' ||
    language !== 'all' ||
    era !== 'all' ||
    minRating > 0 ||
    Boolean(collection);

  const backdropImageUrl =
    backdropMode === 'spotlight' && activeSpotlight?.Poster && activeSpotlight.Poster !== 'N/A'
      ? activeSpotlight.Poster
      : cinemaBackdrop;

  return (
    <div className="home-page">
      {/* Full-bleed Photographic Front-Page Background Stage */}
      <div className={`home-backdrop-stage mode-${backdropMode}`} aria-hidden="true">
        <img src={backdropImageUrl} alt="" className="home-backdrop-img" />
        <div className="home-backdrop-scrim" />
        <div className="home-backdrop-vignette" />
      </div>

      <section className="hero">
        <div className="hero-top-meta">
          <div className="hero-eyebrow">
            <Clapperboard size={14} className="hero-eyebrow-icon" />
            <span>Edition 04 · World Cinema Archive</span>
          </div>

          <div className="backdrop-switcher" role="group" aria-label="Backdrop atmosphere">
            <button
              type="button"
              className={`backdrop-pill ${backdropMode === 'theatre' ? 'active' : ''}`}
              onClick={() => setBackdropMode('theatre')}
            >
              35mm Theatre
            </button>
            <button
              type="button"
              className={`backdrop-pill ${backdropMode === 'spotlight' ? 'active' : ''}`}
              onClick={() => setBackdropMode('spotlight')}
            >
              Poster Aura
            </button>
          </div>
        </div>

        <h1>
          Discover your next <em>favorite</em> film
        </h1>

        <p className="hero-subtitle">
          A curated editorial ledger of restored crowd-pleasers, contemporary world cinema, and
          acclaimed series—indexed with full production credits, IMDb scores, and private
          screening notes.
        </p>

        <div className="hero-controls">
          <SearchBar
            query={query}
            setQuery={(newQuery) => {
              setQuery(newQuery);
              setPage(1);
            }}
            onSelectQuickQuery={() => {
              setPage(1);
              setTimeout(scrollToResults, 120);
            }}
          />

          <button
            type="button"
            className="btn-surprise"
            onClick={() => {
              const randomId = getRandomMovieId();
              navigate(`/movie/${randomId}`);
            }}
          >
            <Shuffle size={16} />
            <span>Surprise Me</span>
          </button>

          <button type="button" className="btn-browse-index" onClick={scrollToResults}>
            <ArrowDown size={15} />
            <span>Catalogue</span>
          </button>
        </div>

        {/* Quick Screening Filters */}
        <div className="hero-quick-picks" aria-label="Quick screening filters">
          <span className="hero-quick-label">Quick Picks:</span>
          <button
            type="button"
            className={`quick-pick-chip ${minRating === 8.5 ? 'active' : ''}`}
            onClick={() => {
              setMinRating((prev) => (prev === 8.5 ? 0 : 8.5));
              setSortBy('rating');
              setPage(1);
              scrollToResults();
            }}
          >
            <Star size={12} fill="currentColor" />
            <span>Essential 8.5+</span>
          </button>
          <button
            type="button"
            className={`quick-pick-chip ${era === '2020s' ? 'active' : ''}`}
            onClick={() => {
              setEra((prev) => (prev === '2020s' ? 'all' : '2020s'));
              setSortBy('newest');
              setPage(1);
              scrollToResults();
            }}
          >
            <span>2020s Releases</span>
          </button>
          <button
            type="button"
            className={`quick-pick-chip ${category === 'Bollywood' ? 'active' : ''}`}
            onClick={() => {
              setCategory((prev) => (prev === 'Bollywood' ? 'All' : 'Bollywood'));
              setPage(1);
              scrollToResults();
            }}
          >
            <span>Hindi Cinema</span>
          </button>
          <button
            type="button"
            className={`quick-pick-chip ${mediaType === 'series' ? 'active' : ''}`}
            onClick={() => {
              setMediaType((prev) => (prev === 'series' ? 'all' : 'series'));
              setPage(1);
              scrollToResults();
            }}
          >
            <span>Binge Series</span>
          </button>
        </div>

        <div className="hero-ledger" aria-label="Archive overview">
          <span className="hero-ledger-item">
            <strong>{catalogStats.totalTitles}</strong> Catalogued Titles
          </span>
          <span className="hero-ledger-sep" aria-hidden="true" />
          <span className="hero-ledger-item">
            <strong>{catalogStats.languageCount}</strong> Languages
          </span>
          <span className="hero-ledger-sep" aria-hidden="true" />
          <span className="hero-ledger-item">
            <strong>{catalogStats.avgRating}</strong> Mean IMDb
          </span>
          <span className="hero-ledger-sep" aria-hidden="true" />
          <span className="hero-ledger-item">
            <strong>
              {catalogStats.minYear}–{catalogStats.maxYear}
            </strong>{' '}
            Span
          </span>
        </div>
      </section>

      {isDefaultSearch && page === 1 && (
        <SpotlightCard movies={spotlightMovies} onSelectMovie={setActiveSpotlight} />
      )}

      {/* Programmed Collections / Editorial Shelves */}
      {isDefaultSearch && page === 1 && (
        <section className="programmes-section" aria-label="Programmed cinema collections">
          <div className="section-heading-bar">
            <div>
              <span className="mono-label">Curated Programmes</span>
              <h2 className="section-title">Seasonal Editorial Shelves</h2>
            </div>
            <p className="section-caption">
              Hand-grouped double features and thematic runs—select any shelf to filter the archive
              below.
            </p>
          </div>

          <div className="programmes-grid">
            {curatedCollections.map((item) => {
              const isSelected = collection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`programme-card glass-panel ${isSelected ? 'active' : ''}`}
                  onClick={() => handleCollectionSelect(item.id)}
                >
                  <div className="programme-card-top">
                    <span className="programme-kicker">{item.kicker}</span>
                    <div className="programme-poster-stack" aria-hidden="true">
                      {item.previewMovies.map((pm) =>
                        pm.Poster && pm.Poster !== 'N/A' ? (
                          <img key={pm.imdbID} src={pm.Poster} alt="" loading="lazy" />
                        ) : null,
                      )}
                    </div>
                  </div>

                  <div className="programme-card-body">
                    <h3>{item.title}</h3>
                    <div className="programme-subtitle">{item.subtitle}</div>
                    <p>{item.description}</p>
                  </div>

                  <div className="programme-card-foot">
                    <span>{item.count} titles</span>
                    <span>★ {item.avgRating} avg</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {history.length > 0 && isDefaultSearch && (
        <section className="history-section" aria-label="Recently viewed titles">
          <div className="history-header">
            <h2 className="history-title">
              <History size={19} className="history-title-icon" />
              <span>Recently Viewed</span>
              <span className="history-count-tag">{history.length}</span>
            </h2>
            <button
              type="button"
              className="clear-history-btn"
              onClick={handleClearHistory}
              title="Clear history"
            >
              <Trash2 size={14} />
              <span>Clear</span>
            </button>
          </div>

          <div className="history-carousel">
            {history.map((movie) => (
              <div key={movie.imdbID} className="history-card-wrapper">
                <Link to={`/movie/${movie.imdbID}`} className="history-card">
                  <div className="history-poster-wrap">
                    {movie.Poster && movie.Poster !== 'N/A' ? (
                      <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="history-poster"
                        loading="lazy"
                      />
                    ) : (
                      <div className="no-poster">
                        <Film size={22} strokeWidth={1.6} />
                      </div>
                    )}
                  </div>
                  <div className="history-info">
                    <div className="history-title-text" title={movie.Title}>
                      {movie.Title}
                    </div>
                    {movie.Year && <div className="history-year">{movie.Year}</div>}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="results-section">
        <div className="results-controls">
          <div className="category-strip-wrap">
            <div className="category-strip" role="tablist" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`category-pill ${category === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {activeCollectionObj && (
            <div className="active-programme-banner glass-panel">
              <div className="active-programme-copy">
                <span className="programme-kicker">{activeCollectionObj.kicker}</span>
                <strong>{activeCollectionObj.title}</strong>
                <span className="active-programme-desc">{activeCollectionObj.description}</span>
              </div>
              <button
                type="button"
                className="clear-history-btn"
                onClick={() => {
                  setCollection('');
                  setPage(1);
                }}
              >
                <X size={14} />
                <span>Exit Shelf</span>
              </button>
            </div>
          )}

          <div className="filter-toolbar">
            <div className="results-heading-row">
              <h2 className="results-heading">
                {activeCollectionObj
                  ? activeCollectionObj.title
                  : isDefaultSearch
                    ? 'Archive Catalogue'
                    : `Results${debouncedQuery ? ` for "${debouncedQuery}"` : ''}${category !== 'All' ? ` in ${category}` : ''}`}
              </h2>
              {!loading && totalResults > 0 && (
                <span className="results-count-pill">
                  {totalResults} {totalResults === 1 ? 'title' : 'titles'}
                </span>
              )}
              {!loading && hasLiveMatches && (
                <span className="results-live-pill">
                  <Globe size={12} />
                  <span>Worldwide Index</span>
                </span>
              )}
            </div>

            <div className="toolbar-right">
              <div className="type-segmented" role="group" aria-label="Filter by format">
                {MEDIA_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`type-seg-btn ${mediaType === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setMediaType(item.id);
                      setPage(1);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={`filter-drawer-toggle ${showFilters || advancedFilterCount > 0 ? 'active' : ''}`}
                onClick={() => setShowFilters((prev) => !prev)}
                aria-expanded={showFilters}
              >
                <SlidersHorizontal size={14} />
                <span>Filters</span>
                {advancedFilterCount > 0 && (
                  <span className="filter-badge-count">{advancedFilterCount}</span>
                )}
              </button>

              <div className="view-toggle-group" role="group" aria-label="Layout view mode">
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => handleViewModeChange('grid')}
                  aria-label="Poster grid view"
                  title="Poster Grid"
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => handleViewModeChange('list')}
                  aria-label="Editorial index list view"
                  title="Editorial List"
                >
                  <List size={15} />
                </button>
              </div>

              <div className="sort-select-wrap">
                <ArrowUpDown size={14} className="sort-select-icon" />
                <select
                  className="sort-select"
                  aria-label="Sort titles"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="featured">Featured Order</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest First</option>
                  <option value="title">Title (A–Z)</option>
                </select>
                <ChevronDown size={14} className="sort-chevron" />
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="advanced-filter-panel glass-panel">
              <div className="adv-filter-group">
                <label htmlFor="language-filter" className="adv-filter-label">
                  <Globe size={13} />
                  <span>Language</span>
                </label>
                <div className="sort-select-wrap">
                  <select
                    id="language-filter"
                    className="sort-select adv-select"
                    value={language}
                    onChange={(e) => {
                      setLanguage(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All Languages</option>
                    {availableLanguages.map((lang) => (
                      <option key={lang.name} value={lang.name}>
                        {lang.name} ({lang.count})
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="sort-chevron" />
                </div>
              </div>

              <div className="adv-filter-group">
                <label htmlFor="era-filter" className="adv-filter-label">
                  <Clock size={13} />
                  <span>Release Era</span>
                </label>
                <div className="sort-select-wrap">
                  <select
                    id="era-filter"
                    className="sort-select adv-select"
                    value={era}
                    onChange={(e) => {
                      setEra(e.target.value);
                      setPage(1);
                    }}
                  >
                    {ERA_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="sort-chevron" />
                </div>
              </div>

              <div className="adv-filter-group">
                <span className="adv-filter-label">
                  <Star size={13} />
                  <span>Minimum IMDb</span>
                </span>
                <div className="type-segmented" role="group" aria-label="Minimum IMDb rating">
                  {RATING_THRESHOLDS.map((th) => (
                    <button
                      key={th.value}
                      type="button"
                      className={`type-seg-btn ${minRating === th.value ? 'active' : ''}`}
                      onClick={() => {
                        setMinRating(th.value);
                        setPage(1);
                      }}
                    >
                      {th.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {hasAnyActiveFilter && (
            <div className="active-chips-bar" aria-label="Active filters">
              {debouncedQuery.trim() && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                >
                  <span>Search: &ldquo;{debouncedQuery.trim()}&rdquo;</span>
                  <X size={12} />
                </button>
              )}
              {category !== 'All' && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setCategory('All');
                    setPage(1);
                  }}
                >
                  <span>Category: {category}</span>
                  <X size={12} />
                </button>
              )}
              {mediaType !== 'all' && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setMediaType('all');
                    setPage(1);
                  }}
                >
                  <span>Format: {mediaType === 'movie' ? 'Films' : 'Series'}</span>
                  <X size={12} />
                </button>
              )}
              {language !== 'all' && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setLanguage('all');
                    setPage(1);
                  }}
                >
                  <span>Language: {language}</span>
                  <X size={12} />
                </button>
              )}
              {era !== 'all' && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setEra('all');
                    setPage(1);
                  }}
                >
                  <span>Era: {era === 'classic' ? 'Pre-2000' : era}</span>
                  <X size={12} />
                </button>
              )}
              {minRating > 0 && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => {
                    setMinRating(0);
                    setPage(1);
                  }}
                >
                  <span>IMDb {minRating}+</span>
                  <X size={12} />
                </button>
              )}
              <button type="button" className="reset-filters-link" onClick={resetAllFilters}>
                <RotateCcw size={12} />
                <span>Reset All</span>
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <Loading count={10} />
        ) : error && !isDefaultSearch ? (
          <EmptyState
            title="No matching titles"
            message={error}
            actionText="Reset All Filters"
            onActionClick={resetAllFilters}
          />
        ) : viewMode === 'list' ? (
          <>
            <div className="movie-list-view">
              {movies.map((movie) => {
                const fav = isFavorite(movie.imdbID);
                const compared = compareList.some((m) => m.imdbID === movie.imdbID);
                const hasPoster = movie.Poster && movie.Poster !== 'N/A';

                return (
                  <article
                    key={movie.imdbID}
                    className={`movie-list-row glass-panel ${compared ? 'is-compared' : ''}`}
                  >
                    <Link to={`/movie/${movie.imdbID}`} className="list-row-poster">
                      {hasPoster ? (
                        <img src={movie.Poster} alt={`${movie.Title} poster`} loading="lazy" />
                      ) : (
                        <div className="no-poster">
                          <Film size={22} />
                        </div>
                      )}
                    </Link>

                    <div className="list-row-main">
                      <div className="list-row-top">
                        <div className="list-row-title-wrap">
                          <Link to={`/movie/${movie.imdbID}`} className="list-row-title">
                            {movie.Title}
                          </Link>
                          <div className="list-row-badges">
                            <span className="movie-year-mono">{movie.Year}</span>
                            {movie.Runtime && movie.Runtime !== 'N/A' && (
                              <span className="list-meta-dot">{movie.Runtime}</span>
                            )}
                            <span className="movie-type-pill">{movie.Type}</span>
                            {movie.Language && (
                              <span className="list-lang-pill">{movie.Language}</span>
                            )}
                          </div>
                        </div>

                        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                          <div className="list-rating-pill">
                            <Star size={13} fill="currentColor" />
                            <span>{movie.imdbRating}</span>
                          </div>
                        )}
                      </div>

                      <p className="list-row-plot">
                        {movie.Plot && movie.Plot !== 'N/A'
                          ? movie.Plot
                          : 'Open the full dossier to inspect technical specifications and credits.'}
                      </p>

                      <div className="list-row-footer">
                        <div className="list-row-credits">
                          <span>{movie.Genre}</span>
                          {movie.Director && movie.Director !== 'Unknown' && (
                            <span> · Dir. {movie.Director}</span>
                          )}
                        </div>

                        <div className="list-row-actions">
                          <button
                            type="button"
                            className="list-action-btn"
                            onClick={() => setPreviewMovie(movie)}
                          >
                            <Eye size={14} />
                            <span>Quick Look</span>
                          </button>

                          <button
                            type="button"
                            className={`list-action-btn ${compared ? 'active' : ''}`}
                            disabled={!compared && compareList.length >= 3}
                            onClick={() => toggleCompare(movie)}
                          >
                            {compared ? <Check size={14} /> : <GitCompareArrows size={14} />}
                            <span>{compared ? 'Comparing' : 'Compare'}</span>
                          </button>

                          <button
                            type="button"
                            className={`list-action-btn fav ${fav ? 'active' : ''}`}
                            onClick={(e) => toggleFavoriteDirect(e, movie)}
                          >
                            <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
                            <span>{fav ? 'Saved' : 'Save'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {movies.length > 0 && (
              <Pagination
                currentPage={page}
                totalResults={totalResults}
                onPageChange={handlePageChange}
              />
            )}
          </>
        ) : (
          <>
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onQuickPreview={setPreviewMovie}
                  onToggleCompare={toggleCompare}
                  isCompared={compareList.some((m) => m.imdbID === movie.imdbID)}
                  compareDisabled={compareList.length >= 3}
                />
              ))}
            </div>

            {movies.length > 0 && (
              <Pagination
                currentPage={page}
                totalResults={totalResults}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </section>

      {/* Authentic Editorial Guide & Archive Features */}
      <section className="archive-notes-section" aria-label="Archive guide and screening features">
        <div className="section-heading-bar">
          <div>
            <span className="mono-label">Screening Room Guide</span>
            <h2 className="section-title">How This Archive Works</h2>
          </div>
          {catalogStats.topRatedTitle && (
            <Link
              to={`/movie/${catalogStats.topRatedTitle.imdbID}`}
              className="top-rated-shortcut glass-panel"
            >
              <Sparkles size={14} className="hero-eyebrow-icon" />
              <span>
                Highest Rated: <strong>{catalogStats.topRatedTitle.Title}</strong> (
                {catalogStats.topRatedTitle.imdbRating})
              </span>
            </Link>
          )}
        </div>

        <div className="archive-notes-grid">
          <div className="archive-note-card glass-panel">
            <div className="archive-note-icon">
              <Compass size={18} />
            </div>
            <h3>Cross-Regional Indexing</h3>
            <p>
              Browse {catalogStats.movieCount} feature films and {catalogStats.seriesCount} episodic
              series spanning {catalogStats.languageCount} languages—from large-format Hollywood
              releases to Hindi, Telugu, Kannada, Malayalam, Spanish, and Japanese cult classics.
            </p>
          </div>

          <div className="archive-note-card glass-panel">
            <div className="archive-note-icon">
              <Bookmark size={18} />
            </div>
            <h3>Local Screening Notes &amp; Watchlist</h3>
            <p>
              Every dossier includes private 5-star ratings and free-form screening notes stored
              directly in your browser. Save titles to your{' '}
              <Link to="/favorites" className="inline-editorial-link">
                personal watchlist
              </Link>{' '}
              for quick weekend double features with zero account friction.
            </p>
          </div>

          <div className="archive-note-card glass-panel">
            <div className="archive-note-icon">
              <GitCompareArrows size={18} />
            </div>
            <h3>Side-by-Side Comparison &amp; Shortcuts</h3>
            <p>
              Select up to three titles using the compare button on any poster card or switch to
              Editorial List view to scan plots and runtimes. Press <kbd>/</kbd> anywhere to focus
              instant search, or <kbd>Esc</kbd> to dismiss previews.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Comparison Dock */}
      {compareList.length > 0 && (
        <div className="compare-dock glass-panel" role="region" aria-label="Comparison dock">
          <div className="compare-dock-thumbs">
            {compareList.map((item) => (
              <div key={item.imdbID} className="compare-dock-item">
                {item.Poster && item.Poster !== 'N/A' ? (
                  <img src={item.Poster} alt={item.Title} />
                ) : (
                  <span className="compare-dock-fallback">{item.Title.slice(0, 2)}</span>
                )}
                <button
                  type="button"
                  className="compare-dock-remove"
                  onClick={() => toggleCompare(item)}
                  aria-label={`Remove ${item.Title}`}
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>

          <div className="compare-dock-info">
            <strong>{compareList.length} / 3</strong>
            <span>selected to compare</span>
          </div>

          <div className="compare-dock-actions">
            <button
              type="button"
              className="btn-primary compare-dock-cta"
              onClick={() => setIsCompareOpen(true)}
            >
              <GitCompareArrows size={15} />
              <span>Compare</span>
            </button>
            <button
              type="button"
              className="compare-dock-clear"
              onClick={() => setCompareList([])}
              aria-label="Clear comparison selection"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <QuickPreviewModal movie={previewMovie} onClose={() => setPreviewMovie(null)} />

      <CompareModal
        movies={compareList}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) =>
          setCompareList((prev) => {
            const next = prev.filter((m) => m.imdbID !== id);
            if (next.length === 0) setIsCompareOpen(false);
            return next;
          })
        }
        onClear={() => setCompareList([])}
      />
    </div>
  );
}
