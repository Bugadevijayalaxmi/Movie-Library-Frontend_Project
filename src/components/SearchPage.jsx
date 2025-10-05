import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "YOUR_REAL_API_KEY";

function SearchPage({ query }) {
  const [movies, setMovies] = useState([]);
  const [genresMap, setGenresMap] = useState({});

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const resp = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`);

        const data = await resp.json();
        const map = {};
        data.genres.forEach((g) => (map[g.id] = g.name));
        setGenresMap(map);
      } catch (err) {
        console.error("Error fetching genres:", err);
      }
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    if (!query) {
      setMovies([]);
      return;
    }
    const fetchMovies = async () => {
      try {
        const resp = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query
          )}`
        );
        const data = await resp.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error("Error searching movies:", err);
      }
    };
    fetchMovies();
  }, [query]);

  return (
    <div className="search-page">
      {movies.length === 0 && query && (
        <p>No results found for “{query}”</p>
      )}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            genresMap={genresMap}
          />
        ))}
      </div>
    </div>
  );
}
export default SearchPage;
