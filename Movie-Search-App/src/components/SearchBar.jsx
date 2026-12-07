import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Film, Globe, Loader2, Search, Star, TrendingUp, X } from 'lucide-react';
import { getInstantSuggestions, searchLiveSuggestions } from '../api';

const QUICK_PROMPTS = [
  'Christopher Nolan',
  'RRR',
  'The Dark Knight',
  'Priyadarshan',
  'Breaking Bad',
  'Titanic',
];

export default function SearchBar({ query, setQuery, onSelectQuickQuery }) {
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [remoteResult, setRemoteResult] = useState({ forQuery: '', items: [] });
  const [resolvedQuery, setResolvedQuery] = useState('');

  const localSuggestions = useMemo(() => getInstantSuggestions(query, 4), [query]);
  const trimmedQuery = query.trim();

  useEffect(() => {
    if (trimmedQuery.length < 2) {
      return undefined;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const live = await searchLiveSuggestions(trimmedQuery, 5);
        if (!cancelled) {
          setRemoteResult({ forQuery: trimmedQuery, items: live });
          setResolvedQuery(trimmedQuery);
        }
      } catch {
        if (!cancelled) {
          setRemoteResult({ forQuery: trimmedQuery, items: [] });
          setResolvedQuery(trimmedQuery);
        }
      }
    }, 260);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmedQuery]);

  const searchingRemote = trimmedQuery.length >= 2 && resolvedQuery !== trimmedQuery;

  const combinedSuggestions = useMemo(() => {
    const remoteItems =
      trimmedQuery.length >= 2 && remoteResult.forQuery === trimmedQuery
        ? remoteResult.items
        : [];
    const seenTitles = new Set(
      localSuggestions.map((m) => m.Title.toLowerCase().replace(/[^a-z0-9]/g, '')),
    );
    const uniqueRemote = remoteItems.filter((item) => {
      const key = item.Title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (seenTitles.has(key)) return false;
      seenTitles.add(key);
      return true;
    });
    return [...localSuggestions, ...uniqueRemote].slice(0, 6);
  }, [localSuggestions, remoteResult, trimmedQuery]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleClear = () => {
    setQuery('');
    setRemoteResult({ forQuery: '', items: [] });
    setResolvedQuery('');
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handlePromptPick = (term) => {
    setQuery(term);
    setIsOpen(false);
    setActiveIndex(-1);
    if (onSelectQuickQuery) {
      onSelectQuickQuery(term);
    }
  };

  const handleInputKeyDown = (e) => {
    if (!isOpen) return;

    if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
      return;
    }

    if (e.key === 'Enter' && activeIndex >= 0 && combinedSuggestions[activeIndex]) {
      e.preventDefault();
      const chosen = combinedSuggestions[activeIndex];
      setIsOpen(false);
      navigate(`/movie/${chosen.imdbID}`);
      return;
    }

    if (e.key === 'Enter') {
      setIsOpen(false);
      if (onSelectQuickQuery && query.trim()) {
        onSelectQuickQuery(query.trim());
      }
      return;
    }

    if (combinedSuggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % combinedSuggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? combinedSuggestions.length - 1 : prev - 1,
      );
    }
  };

  const hasQuery = query.trim().length > 0;

  return (
    <div className="search-container" ref={containerRef}>
      <Search className="search-icon" size={18} />
      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder="Search any movie, series, director, or actor..."
        aria-label="Search movies and series"
        aria-expanded={isOpen}
        aria-autocomplete="list"
        value={query}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(-1);
          setIsOpen(true);
        }}
        onKeyDown={handleInputKeyDown}
      />
      {query ? (
        <button
          type="button"
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X size={15} />
        </button>
      ) : (
        <span className="kbd-hint" aria-hidden="true">
          /
        </span>
      )}

      {isOpen && (
        <div className="search-dropdown" role="listbox" aria-label="Search suggestions">
          {!hasQuery ? (
            <div className="search-dropdown-prompts">
              <div className="search-dropdown-label">
                <TrendingUp size={13} />
                <span>Try Searching Any Title</span>
              </div>
              <div className="search-prompt-chips">
                {QUICK_PROMPTS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="search-prompt-chip"
                    onClick={() => handlePromptPick(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : combinedSuggestions.length > 0 ? (
            <div className="search-dropdown-list">
              <div className="search-dropdown-label">
                <Globe size={12} />
                <span>
                  Matches for &ldquo;{query.trim()}&rdquo;
                  {searchingRemote ? ' · Expanding global index...' : ' · Enter to view all'}
                </span>
              </div>
              {combinedSuggestions.map((movie, idx) => (
                <button
                  key={movie.imdbID}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  className={`search-suggestion-item ${idx === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`/movie/${movie.imdbID}`);
                  }}
                >
                  <div className="search-suggestion-thumb">
                    {movie.Poster && movie.Poster !== 'N/A' ? (
                      <img src={movie.Poster} alt="" loading="lazy" />
                    ) : (
                      <Film size={14} />
                    )}
                  </div>
                  <div className="search-suggestion-meta">
                    <div className="search-suggestion-title">{movie.Title}</div>
                    <div className="search-suggestion-sub">
                      {movie.Year}
                      {movie.Director && movie.Director !== 'Unknown'
                        ? ` · ${movie.Director}`
                        : ` · ${movie.Genre}`}
                    </div>
                  </div>
                  {movie.imdbRating && movie.imdbRating !== 'N/A' ? (
                    <span className="search-suggestion-rating">
                      <Star size={11} fill="currentColor" />
                      {movie.imdbRating}
                    </span>
                  ) : (
                    <span className="search-suggestion-live">Live</span>
                  )}
                  <ArrowUpRight size={14} className="search-suggestion-arrow" />
                </button>
              ))}
            </div>
          ) : searchingRemote ? (
            <div className="search-dropdown-loading">
              <Loader2 size={15} className="spin-icon" />
              <span>Searching global cinema catalog for &ldquo;{query.trim()}&rdquo;...</span>
            </div>
          ) : (
            <div className="search-dropdown-empty">
              No titles found for &ldquo;{query.trim()}&rdquo; — check spelling or try a shorter
              title.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
