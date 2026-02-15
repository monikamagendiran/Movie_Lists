import "./App.css";
import React, { useEffect, useState } from "react";

function App() {

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
  <div>
    <h1>Nice Movies:</h1>

    <div className="movies-container">
      {movies.map(movie => (
        <div key={movie.id} className="movie-card">
          <div className="movie-title">{movie.title}</div>
          <div className="movie-tagline">{movie.tagline}</div>
          <div className="movie-rating">
            Rating: {movie.vote_average}/10
          </div>
        </div>
      ))}
    </div>

  </div>
);
}

export default App;