import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useMovieContext } from "../contexts/MovieContext";
import {
  getMovieDetails,
  getTVDetails,
  getCollection,
  getRecommendations,
  getCredits
} from "../services/api";
import "../css/Details.css";

function Details() {
  const { mediaType, id } = useParams();
  const navigate = useNavigate();
  
  const {
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    getMovieStatus,
    addToList,
    removeFromAllWatchlists,
    updateEpisodeProgress,
    getEpisodeProgress
  } = useMovieContext();

  const [details, setDetails] = useState(null);
  const [collection, setCollection] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const favorite = isFavorite(Number(id));
  const status = getMovieStatus(Number(id));
  const watchedEpisodes = getEpisodeProgress(Number(id));

  useEffect(() => {
    const fetchAllDetails = async () => {
      setLoading(true);
      setError(null);
      setCollection(null);
      
      try {
        let detailsData;
        
        // 1. Fetch main details
        if (mediaType === "movie") {
          detailsData = await getMovieDetails(id);
          setDetails(detailsData);
          
          // If belongs to collection, fetch prequel/sequel collection details
          if (detailsData.belongs_to_collection) {
            try {
              const collData = await getCollection(detailsData.belongs_to_collection.id);
              // Sort parts by release date
              if (collData.parts) {
                collData.parts.sort((a, b) => {
                  if (!a.release_date) return 1;
                  if (!b.release_date) return -1;
                  return new Date(a.release_date) - new Date(b.release_date);
                });
              }
              setCollection(collData);
            } catch (collErr) {
              console.error("Failed to fetch collection", collErr);
            }
          }
        } else if (mediaType === "tv") {
          detailsData = await getTVDetails(id);
          setDetails(detailsData);
        } else {
          throw new Error("Invalid media type");
        }

        // 2. Fetch recommendations
        const recsData = await getRecommendations(mediaType, id);
        setRecommendations(recsData || []);

        // 3. Fetch credits (cast)
        const creditsData = await getCredits(mediaType, id);
        setCast(creditsData.cast?.slice(0, 10) || []);

      } catch (err) {
        console.error(err);
        setError("Failed to load details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllDetails();
  }, [mediaType, id]);

  if (loading) return <div className="details-loading">Loading details...</div>;
  if (error) return <div className="details-error">{error}</div>;
  if (!details) return <div className="details-error">No details found.</div>;

  const title = details.title || details.name || "Untitled";
  const tagline = details.tagline || "";
  const overview = details.overview || "No overview available.";
  const releaseDate = details.release_date || details.first_air_date || "";
  const year = releaseDate ? releaseDate.split("-")[0] : "N/A";
  const rating = details.vote_average ? details.vote_average.toFixed(1) : "N/A";
  const genres = details.genres || [];
  const runtime = details.runtime 
    ? `${details.runtime} min` 
    : details.episode_run_time && details.episode_run_time.length > 0 
      ? `${details.episode_run_time[0]} min` 
      : "";

  const backdropUrl = details.backdrop_path
    ? `https://image.tmdb.org/t/p/original${details.backdrop_path}`
    : "";
  const posterUrl = details.poster_path
    ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
    : `https://placehold.co/500x750/1a1a1a/ffffff?text=${encodeURIComponent(title)}`;

  const handleFavoriteToggle = () => {
    const movieObj = {
      id: details.id,
      title: details.title,
      name: details.name,
      poster_path: details.poster_path,
      release_date: details.release_date,
      first_air_date: details.first_air_date,
      vote_average: details.vote_average,
      media_type: mediaType
    };
    if (favorite) removeFromFavorites(details.id);
    else addToFavorites(movieObj);
  };

  const handleWatchlistChange = (e) => {
    const selectedList = e.target.value;
    const movieObj = {
      id: details.id,
      title: details.title,
      name: details.name,
      poster_path: details.poster_path,
      release_date: details.release_date,
      first_air_date: details.first_air_date,
      vote_average: details.vote_average,
      media_type: mediaType
    };

    if (selectedList === "") {
      removeFromAllWatchlists(details.id);
    } else {
      addToList(movieObj, selectedList);
    }
  };

  const totalEpisodes = details.number_of_episodes || 0;

  const handleEpisodeChange = (delta) => {
    const newCount = Math.min(totalEpisodes, Math.max(0, watchedEpisodes + delta));
    updateEpisodeProgress(details.id, newCount);
  };

  const episodeProgressPercent = totalEpisodes > 0 
    ? Math.round((watchedEpisodes / totalEpisodes) * 100) 
    : 0;

  return (
    <div className="details-container">
      {/* Backdrop Hero Section */}
      <div 
        className="details-hero" 
        style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none' }}
      >
        <div className="hero-overlay"></div>
      </div>

      <div className="details-content-wrapper">
        {/* Left Sidebar: Poster & Primary Actions */}
        <div className="details-sidebar">
          <div className="details-poster-card">
            <img src={posterUrl} alt={title} className="details-poster" />
            {mediaType === 'tv' && <span className="details-media-badge">TV Series</span>}
          </div>
          
          <div className="details-actions">
            <button 
              className={`details-fav-btn ${favorite ? "active" : ""}`}
              onClick={handleFavoriteToggle}
            >
              {favorite ? "❤️ In Favorites" : "🖤 Add to Favorites"}
            </button>

            <div className="details-watchlist-control">
              <label htmlFor="details-watchlist">Watch Status</label>
              <select 
                id="details-watchlist"
                className="details-watchlist-select" 
                value={status || ""} 
                onChange={handleWatchlistChange}
              >
                <option value="">Not Tracked</option>
                <option value="watching">📺 Watching</option>
                <option value="planToWatch">📅 Plan to Watch</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Pane: Info & Rich Sections */}
        <div className="details-main-info">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          
          <h1 className="details-title">{title} <span className="details-year">({year})</span></h1>
          {tagline && <p className="details-tagline">"{tagline}"</p>}

          <div className="details-meta-row">
            {rating !== "N/A" && <span className="details-rating-badge">★ {rating}</span>}
            {runtime && <span className="details-runtime">{runtime}</span>}
            <span className="details-release-date">Released: {releaseDate}</span>
          </div>

          <div className="details-genres">
            {genres.map(g => (
              <span key={g.id} className="genre-tag">{g.name}</span>
            ))}
          </div>

          <div className="details-section">
            <h3>Overview</h3>
            <p className="details-overview-text">{overview}</p>
          </div>

          {/* Episode Tracker (Only for TV Shows) */}
          {mediaType === "tv" && totalEpisodes > 0 && (
            <div className="details-section tv-tracker-card">
              <h3>📺 Episode Tracking</h3>
              <div className="tracker-status-row">
                <span className="episodes-watched-text">
                  Watched <strong>{watchedEpisodes}</strong> of <strong>{totalEpisodes}</strong> episodes
                </span>
                <span className="progress-percent-text">{episodeProgressPercent}%</span>
              </div>
              
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${episodeProgressPercent}%` }}
                ></div>
              </div>

              <div className="tracker-controls">
                <button 
                  onClick={() => handleEpisodeChange(-1)} 
                  disabled={watchedEpisodes <= 0}
                  className="tracker-btn"
                >
                  -1 Episode
                </button>
                <button 
                  onClick={() => handleEpisodeChange(1)} 
                  disabled={watchedEpisodes >= totalEpisodes}
                  className="tracker-btn"
                >
                  +1 Episode
                </button>
                <button 
                  onClick={() => handleEpisodeChange(5)} 
                  disabled={watchedEpisodes + 5 > totalEpisodes}
                  className="tracker-btn"
                >
                  +5
                </button>
                <button 
                  onClick={() => updateEpisodeProgress(details.id, totalEpisodes)} 
                  disabled={watchedEpisodes === totalEpisodes}
                  className="tracker-btn complete-all-btn"
                >
                  Mark All Watched
                </button>
              </div>
            </div>
          )}

          {/* Prequels & Sequels Timeline (Only for Movie Collections) */}
          {mediaType === "movie" && collection && (
            <div className="details-section collection-card">
              <h3>🎬 Prequels & Sequels ({collection.name})</h3>
              <div className="collection-timeline">
                {collection.parts?.map((part, index) => {
                  const partYear = part.release_date ? part.release_date.split("-")[0] : "TBA";
                  const isCurrent = part.id === details.id;
                  
                  return (
                    <div 
                      key={part.id} 
                      className={`timeline-item ${isCurrent ? "current" : ""}`}
                    >
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        {isCurrent ? (
                          <div className="timeline-title-row">
                            <strong>{part.title}</strong>
                            <span className="current-badge">Currently Viewing</span>
                          </div>
                        ) : (
                          <Link to={`/details/movie/${part.id}`} className="timeline-link">
                            {part.title}
                          </Link>
                        )}
                        <span className="timeline-year">{partYear}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Cast */}
          {cast.length > 0 && (
            <div className="details-section">
              <h3>Cast</h3>
              <div className="cast-grid">
                {cast.map(actor => (
                  <div key={actor.id} className="cast-card">
                    <img 
                      src={actor.profile_path 
                        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}` 
                        : "https://placehold.co/185x278/1a1a1a/ffffff?text=No+Photo"} 
                      alt={actor.name} 
                    />
                    <div className="cast-info">
                      <span className="cast-name">{actor.name}</span>
                      <span className="cast-character">{actor.character}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations Footer */}
      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <h2>You May Also Like</h2>
          <div className="recommendations-scroll">
            {recommendations.slice(0, 10).map(rec => {
              const recTitle = rec.title || rec.name || "Untitled";
              const recYear = (rec.release_date || rec.first_air_date || "").split("-")[0] || "";
              const recPoster = rec.poster_path
                ? `https://image.tmdb.org/t/p/w342${rec.poster_path}`
                : `https://placehold.co/342x513/1a1a1a/ffffff?text=${encodeURIComponent(recTitle)}`;
              
              return (
                <Link 
                  to={`/details/${rec.media_type || mediaType}/${rec.id}`} 
                  key={rec.id} 
                  className="rec-card"
                >
                  <img src={recPoster} alt={recTitle} />
                  <div className="rec-info">
                    <h4>{recTitle}</h4>
                    {recYear && <span className="rec-year">{recYear}</span>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Details;
