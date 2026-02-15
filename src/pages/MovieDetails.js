import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  useEffect(() => {

    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));

  }, [id]);


  if (!movie) {
    return <div>Loading...</div>;
  }


  const formattedDate =
    new Date(movie.release_date)
      .toLocaleDateString();


  return (
    <div style={{ padding: "20px" }}>

      <button onClick={() => navigate("/")}>
        Back to List
      </button>

      <h1>{movie.title}</h1>

      <p>
        <strong>Tagline:</strong> {movie.tagline}
      </p>

      <p>
        <strong>Release Date:</strong> {formattedDate}
      </p>

      <p>
        <strong>Runtime:</strong> {movie.runtime} minutes
      </p>

      <p>
        <strong>Rating:</strong> {movie.vote_average}/10
      </p>

      <p>
        <strong>Overview:</strong> {movie.overview}
      </p>

    </div>
  );
}

export default MovieDetails;