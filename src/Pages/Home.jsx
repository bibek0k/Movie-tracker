import MovieCard from "../Component/MovieCard";
import { useState, useEffect } from "react";
import { searchMulti, getPopulerMovies, getPopularTVShows } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrendingContent = async () => {
      try {
        const [popularMovies, popularTV] = await Promise.all([
          getPopulerMovies(),
          getPopularTVShows()
        ]);
        setMovies(popularMovies);
        setTvShows(popularTV);
      } catch (err) {
        console.error(err);
        setError("Failed to load trending content...");
      } finally {
        setLoading(false);
      }
    };
    loadTrendingContent();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    if (loading) return;
    setLoading(true);
    try {
      const results = await searchMulti(searchQuery);
      setSearchResults(results);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to search content...");
    } finally {
      setLoading(false);
    }
  }

  function handleClearSearch() {
    setSearchQuery("");
    setSearchResults(null);
  }

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Search for movies or TV series..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button type="button" className="clear-search-btn" onClick={handleClearSearch}>
              ✕
            </button>
          )}
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : searchResults !== null ? (
        <div className="search-results-section">
          <h2 className="section-title">Search Results</h2>
          {searchResults.length === 0 ? (
            <p className="no-results">No movies or TV shows found for "{searchQuery}"</p>
          ) : (
            <div className="movies-grid">
              {searchResults.map((item) => (
                <MovieCard movie={item} key={item.id} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="dashboard-content">
          <section className="home-section">
            <h2 className="section-title">🍿 Trending Movies</h2>
            <div className="movies-grid">
              {movies.slice(0, 8).map((movie) => (
                <MovieCard movie={{ ...movie, media_type: 'movie' }} key={movie.id} />
              ))}
            </div>
          </section>

          <section className="home-section">
            <h2 className="section-title">📺 Popular TV Series</h2>
            <div className="movies-grid">
              {tvShows.slice(0, 8).map((show) => (
                <MovieCard movie={{ ...show, media_type: 'tv' }} key={show.id} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default Home;

