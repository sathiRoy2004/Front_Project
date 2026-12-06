
import React, { useState, useEffect } from "react";
import { FaSearch, FaHeart, FaFilm } from "react-icons/fa";

import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import { searchMovies, getMovieDetails } from "./services/movieApi";

import "./App.css";

function App() {
  const [search, setSearch] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  // Debounced movie search
  useEffect(() => {
    if (showFavorites) return;

    if (!search.trim()) {
      setMovies([]);
      setTotalResults(0);
      setError("");
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(search.trim(), page);

        if (data.Response === "True") {
          setMovies(data.Search || []);
          setTotalResults(Number(data.totalResults) || 0);
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error || "No movies found.");
        }
      } catch (err) {
        setMovies([]);
        setTotalResults(0);
        setError("Unable to fetch movies. Check your API key and internet connection.");
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search, page, showFavorites]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove favorites
  const toggleFavorite = (movie) => {
    setFavorites((previous) => {
      const exists = previous.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (exists) {
        return previous.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...previous, movie];
    });
  };

  // Open movie details
  const handleSelectMovie = async (id) => {
    try {
      setLoading(true);
      const data = await getMovieDetails(id);

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error || "Movie details unavailable.");
      }
    } catch {
      setError("Unable to load movie details.");
    } finally {
      setLoading(false);
    }
  };

  // Change search text
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
    setShowFavorites(false);
  };

  // Pagination
  const totalPages = Math.min(
    100,
    Math.ceil(totalResults / 10)
  );

  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const visibleMovies = showFavorites ? favorites : movies;

  return (
    <div className="app">

      {/* Navigation */}
      <header className="navbar">
        <div className="logo">
          <FaFilm />
          <span>Movie<span className="highlight">Zone</span></span>
        </div>

        <nav>
          <button
            className={!showFavorites ? "nav-active" : ""}
            onClick={() => {
              setShowFavorites(false);
              setPage(1);
            }}
          >
            Home
          </button>

          <button
            className={showFavorites ? "nav-active" : ""}
            onClick={() => setShowFavorites(true)}
          >
            <FaHeart /> Favorites ({favorites.length})
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR CINEMA EXPERIENCE</p>

          <h1>
            Discover Your Next
            <span> Favourite Movie</span>
          </h1>

          <p className="hero-description">
            Explore thousands of movies, discover stories,
            check ratings and save your favourites.
          </p>

          <div className="search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={handleSearch}
              onFocus={() => setShowFavorites(false)}
            />
          </div>
        </div>
      </section>

      {/* Movie Section */}
      <main className="main-content">

        <div className="section-heading">
          <div>
            <h2>
              {showFavorites ? "My Favorites" : "Explore Movies"}
            </h2>

            <p>
              {showFavorites
                ? "Your saved collection"
                : `Discover movies matching "${search}"`}
            </p>
          </div>
        </div>

        {loading && (
          <div className="message">
            <div className="spinner"></div>
            <p>Finding amazing movies...</p>
          </div>
        )}

        {!loading && error && !showFavorites && (
          <div className="message error">
            {error}
          </div>
        )}

        {!loading && showFavorites && favorites.length === 0 && (
          <div className="message">
            <FaHeart className="empty-heart" />
            <h3>No favorites yet!</h3>
            <p>Add movies to your favorites collection.</p>
          </div>
        )}

        {!loading && !error && !showFavorites &&
          search.trim() && movies.length === 0 && (
            <div className="message">
              No movies found.
            </div>
          )}

        {!loading && !error && visibleMovies.length > 0 && (
          <div className="movie-grid">
            {visibleMovies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onSelect={handleSelectMovie}
                isFavorite={favorites.some(
                  (item) => item.imdbID === movie.imdbID
                )}
                onFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!showFavorites && !loading && movies.length > 0 && (
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => changePage(page + 1)}
            >
              Next
            </button>
          </div>
        )}

      </main>

      {/* Movie Details Popup */}
      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {/* Footer */}
      <footer>
        <p>© 2026 MovieZone | Powered by OMDb API</p>
      </footer>

    </div>
  );
}

export default App;
