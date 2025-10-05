import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

const API_KEY = "cee66f8ff88b64bf2f80947c24507eb4";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [genresMap, setGenresMap] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`
        );
        if (!res.ok) throw new Error("Failed to fetch genres");
        const data = await res.json();
        const map = {};
        data.genres.forEach((g) => {
          map[g.id] = g.name;
        });
        setGenresMap(map);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      const url = searchQuery
        ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}`
        : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=en-US&page=1`;

      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch movies");
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchMovies();
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Trigger movie fetch on submit
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (movies.length === 0) {
    return <div>Loading movies...</div>;
  }

  return (
    <div style={{textAlign:'center'}}>
      <form onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search for movies..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <button type="submit">Search</button>
      </form>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} genresMap={genresMap} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
