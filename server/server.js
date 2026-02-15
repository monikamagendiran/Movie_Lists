const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());

const PORT = 3001;

const moviesPath = path.join(__dirname, "movies_metadata.json");

let movies = [];

try {
  const data = fs.readFileSync(moviesPath, "utf8");
  movies = JSON.parse(data);
} catch (err) {
  console.error("Error loading movies:", err);
}


/**
 * GET /api/movies
 * List movies (title, tagline, vote_average)
 */
app.get("/api/movies", (req, res) => {
  res.json(movies);
});

/**
 * GET /api/movies/:id
 * Get full movie details
 */
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find(m => String(m.id) === req.params.id);
  res.json(movie);
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});