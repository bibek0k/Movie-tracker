import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext"
import { useNavigate } from "react-router-dom"

function MovieCard({ movie }) {
    const { 
        isFavorite, 
        addToFavorites, 
        removeFromFavorites, 
        getMovieStatus, 
        addToList, 
        removeFromAllWatchlists 
    } = useMovieContext()
    
    const navigate = useNavigate()
    
    const favorite = isFavorite(movie.id)
    const status = getMovieStatus(movie.id)
    
    // Normalize media type
    const mediaType = movie.media_type || (movie.name || movie.first_air_date ? 'tv' : 'movie')
    const title = movie.title || movie.name || "Untitled"
    const releaseDate = movie.release_date || movie.first_air_date || ""
    const year = releaseDate ? releaseDate.split("-")[0] : "N/A"
    
    function onFavoriteClick(e) {
        e.stopPropagation()
        e.preventDefault()
        if (favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    function onWatchlistChange(e) {
        e.stopPropagation()
        const selectedValue = e.target.value
        if (selectedValue === "") {
            removeFromAllWatchlists(movie.id)
        } else {
            addToList(movie, selectedValue)
        }
    }

    function handleCardClick() {
        navigate(`/details/${mediaType}/${movie.id}`)
    }

    // Get display text for status badge
    const getStatusBadge = () => {
        switch(status) {
            case 'watching': return <span className="status-badge watching">📺 Watching</span>
            case 'planToWatch': return <span className="status-badge plan-to-watch">📅 Plan to Watch</span>
            case 'completed': return <span className="status-badge completed">✅ Completed</span>
            default: return null
        }
    }

    const posterUrl = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
        : `https://placehold.co/500x750/1a1a1a/ffffff?text=${encodeURIComponent(title)}`

    return (
        <div className="movie-card" onClick={handleCardClick}>
            <div className="movie-poster">
                <img src={posterUrl} alt={title} loading="lazy" />
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                        ♥
                    </button>
                    
                    <div className="watchlist-control">
                        <select 
                            className="watchlist-select" 
                            value={status || ""} 
                            onChange={onWatchlistChange}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <option value="" disabled={!status}>Add to List...</option>
                            <option value="watching">📺 Watching</option>
                            <option value="planToWatch">📅 Plan to Watch</option>
                            <option value="completed">✅ Completed</option>
                            {status && <option value="">❌ Remove List</option>}
                        </select>
                    </div>
                </div>
                {getStatusBadge()}
                {mediaType === 'tv' && <span className="media-type-badge">TV Series</span>}
            </div>
            <div className="movie-info">
                <h3>{title}</h3>
                <div className="movie-meta">
                    <span className="movie-year">{year}</span>
                    {movie.vote_average > 0 && (
                        <span className="movie-rating">★ {movie.vote_average.toFixed(1)}</span>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MovieCard