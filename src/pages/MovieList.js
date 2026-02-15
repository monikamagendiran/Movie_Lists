import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MovieList.css";

function MovieList() {

  const [movies, setMovies] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));

  }, []);


  return (
    <div className="container">

      <h1>Movies List</h1>

      <div className="grid">

        {movies.map(movie => (

          <div
            key={movie.id}
            className="card"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >

            <h2>{movie.title}</h2>

            <p>{movie.tagline}</p>

            <p>
              Rating: {movie.vote_average}/10
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MovieList;