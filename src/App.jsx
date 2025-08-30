import React from "react";
import MovieCard from "./components/MovieCard";
import "./index.css";

const App = () => {
  const movies = [
    {
      title: "Inception",
      rating: 5,
      isTrending: true,
      poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
    },
    {
      title: "Interstellar",
      rating: 4,
      isTrending: false,
      poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
    },
    {
      title: "The Dark Knight",
      rating: 5,
      isTrending: true,
      poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
    },
  ];

  return (
    <div className="app">
      <h1>Movie Recommendations</h1>
      <div className="movie-list">
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            title={movie.title}
            rating={movie.rating}
            isTrending={movie.isTrending}
            poster={movie.poster}
            footer={<button>Watch Now</button>}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
