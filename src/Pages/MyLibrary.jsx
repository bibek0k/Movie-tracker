import { useState } from "react";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../Component/MovieCard";
import "../css/MyLibrary.css";

function MyLibrary() {
  const { favorites, watching, planToWatch, completed } = useMovieContext();
  const [activeTab, setActiveTab] = useState("watching"); // 'watching', 'planToWatch', 'completed', 'favorites'

  const getListByTab = () => {
    switch (activeTab) {
      case "favorites":
        return favorites;
      case "watching":
        return watching;
      case "planToWatch":
        return planToWatch;
      case "completed":
        return completed;
      default:
        return [];
    }
  };

  const getEmptyState = () => {
    switch (activeTab) {
      case "favorites":
        return {
          title: "No Favorites Yet",
          description: "Click the heart button ♥ on any movie or TV series to add it to your favorites!",
          icon: "🌟"
        };
      case "watching":
        return {
          title: "No Shows in Progress",
          description: "Select '📺 Watching' on a card or details page to track what you're currently watching!",
          icon: "📺"
        };
      case "planToWatch":
        return {
          title: "Watchlist is Empty",
          description: "Plan ahead! Select '📅 Plan to Watch' on any movie or TV series you want to watch later.",
          icon: "📅"
        };
      case "completed":
        return {
          title: "No Completed Shows",
          description: "Finished something? Mark it as '✅ Completed' to keep a history of what you've seen!",
          icon: "✅"
        };
      default:
        return { title: "Empty List", description: "", icon: "📁" };
    }
  };

  const currentList = getListByTab();
  const emptyState = getEmptyState();

  return (
    <div className="library-container">
      <div className="library-header">
        <h1>My Library</h1>
        <p>Manage your custom watchlists and favorite titles in one place</p>
      </div>

      <div className="library-tabs">
        <button 
          className={`tab-btn ${activeTab === "watching" ? "active" : ""}`}
          onClick={() => setActiveTab("watching")}
        >
          📺 Watching <span className="tab-count">{watching.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === "planToWatch" ? "active" : ""}`}
          onClick={() => setActiveTab("planToWatch")}
        >
          📅 Plan to Watch <span className="tab-count">{planToWatch.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === "completed" ? "active" : ""}`}
          onClick={() => setActiveTab("completed")}
        >
          ✅ Completed <span className="tab-count">{completed.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          🌟 Favorites <span className="tab-count">{favorites.length}</span>
        </button>
      </div>

      <div className="library-content">
        {currentList.length > 0 ? (
          <div className="movies-grid">
            {currentList.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        ) : (
          <div className="library-empty-state">
            <div className="empty-icon">{emptyState.icon}</div>
            <h2>{emptyState.title}</h2>
            <p>{emptyState.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyLibrary;
