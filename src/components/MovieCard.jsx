import React from "react";

const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  // Convert rating (1-5) to stars
  const stars = "⭐".repeat(rating);

  return (
    <div className="movie-card">
      <img src={poster} alt={title} className="poster" />
      <h2>{title}</h2>
      <p>{stars}</p>
      {isTrending && <span className="trending">🔥 Trending</span>}
      <div className="footer">{footer}</div>
    </div>
  );
};

export default MovieCard;
