import React from "react";

const MovieCard = ({ movie, genresMap }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : null;

  // For search results, movies often have `genre_ids` array
  const genreNames = movie.genre_ids
    ? movie.genre_ids.map(id => genresMap[id]).filter(Boolean)
    : [];

  const handleAddToWatchlist = () => {
    const stored = localStorage.getItem("watchlist");
    let watchlist = stored ? JSON.parse(stored) : [];
    // Avoid duplicates
    if (!watchlist.some(m => m.id === movie.id)) {
      watchlist.push({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        // you can store more fields you need
      });
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", overflow: "hidden" }}>
      {posterUrl && <img src={posterUrl} alt={movie.title} style={{ width: "100%" }} />}
      <div style={{ padding: "8px" }}>
        <h3 style={{ fontSize: "1em" }}>{movie.title}</h3>
        <p style={{ fontSize: "0.85em", color: "#666" }}>
          {genreNames.join(", ")}
        </p>
        <button onClick={handleAddToWatchlist}>
          Add to Watchlist
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
