import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function WatchlistPage() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("watchlist");
    if (stored) {
      setWatchlist(JSON.parse(stored));
    }
  }, []);

  const handleRemove = (movieId) => {
    const filtered = watchlist.filter(m => m.id !== movieId);
    setWatchlist(filtered);
    localStorage.setItem("watchlist", JSON.stringify(filtered));
  };

  return (
    <div>
      {watchlist.length === 0 ? (
        <p></p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "16px",
          }}
        >
          {watchlist.map(movie => (
            <div key={movie.id}>
              <MovieCard
                movie={movie}
                genresMap={{}}  
              />
              <button onClick={() => handleRemove(movie.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WatchlistPage;
