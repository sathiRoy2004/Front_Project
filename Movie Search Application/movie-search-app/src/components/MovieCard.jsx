
import React from "react";
import { FaHeart, FaStar } from "react-icons/fa";

function MovieCard({ movie, onSelect, isFavorite, onFavorite }) {
  return (
    <div className="movie-card">
      <div className="poster-container">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450/222/fff?text=No+Poster"
          }
          alt={movie.Title}
        />

        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(movie);
          }}
          title="Add to favorites"
        >
          <FaHeart />
        </button>
      </div>

      <div className="movie-info" onClick={() => onSelect(movie.imdbID)}>
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>{movie.Year}</span>
          <span className="movie-type">{movie.Type}</span>
        </div>

        <button className="details-btn">
          View Details
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
