// index.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Example movie database in-memory
let movies = [
  { id: 1, title: "Inception", year: "2010", genre: "Sci-Fi", rating: "9" },
  { id: 2, title: "Interstellar", year: "2014", genre: "Sci-Fi", rating: "8.5" }
];

// Get all movies
app.get("/movies", (req, res) => {
  res.json(movies);
});

// Add movie
app.post("/movies", (req, res) => {
  const newMovie = { id: Date.now(), ...req.body };
  movies.push(newMovie);
  res.json(newMovie);
});

// Edit movie
app.put("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id);
  const index = movies.findIndex(m => m.id === movieId);

  if (index !== -1) {
    movies[index] = { id: movieId, ...req.body };
    res.json(movies[index]);
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
});

// Delete movie
app.delete("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id);
  movies = movies.filter(m => m.id !== movieId);
  res.json({ message: "Movie deleted" });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
