
import React from "react";
import { FaTimes, FaStar } from "react-icons/fa";

function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="details-content">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450/222/fff?text=No+Poster"
            }
            alt={movie.Title}
          />

          <div className="details-text">
            <h2>{movie.Title}</h2>

            <p>
              {movie.Year} | {movie.Runtime} | {movie.Rated}
            </p>

            <p><b>Genre:</b> {movie.Genre}</p>
            <p><b>Director:</b> {movie.Director}</p>
            <p><b>Actors:</b> {movie.Actors}</p>

            <p>
              <FaStar className="star-icon" />
              <b> IMDb Rating: </b>
              {movie.imdbRating || "N/A"} / 10
            </p>

            <p><b>Plot:</b> {movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
