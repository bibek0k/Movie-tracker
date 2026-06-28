import {createContext, useState, useContext, useEffect} from "react"

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState(() => {
        const stored = localStorage.getItem("favorites")
        return stored ? JSON.parse(stored) : []
    })
    const [watching, setWatching] = useState(() => {
        const stored = localStorage.getItem("watching")
        return stored ? JSON.parse(stored) : []
    })
    const [planToWatch, setPlanToWatch] = useState(() => {
        const stored = localStorage.getItem("planToWatch")
        return stored ? JSON.parse(stored) : []
    })
    const [completed, setCompleted] = useState(() => {
        const stored = localStorage.getItem("completed")
        return stored ? JSON.parse(stored) : []
    })
    const [episodeProgress, setEpisodeProgress] = useState(() => {
        const stored = localStorage.getItem("episodeProgress")
        return stored ? JSON.parse(stored) : {}
    })

    // Sync state to localStorage

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    useEffect(() => {
        localStorage.setItem('watching', JSON.stringify(watching))
    }, [watching])

    useEffect(() => {
        localStorage.setItem('planToWatch', JSON.stringify(planToWatch))
    }, [planToWatch])

    useEffect(() => {
        localStorage.setItem('completed', JSON.stringify(completed))
    }, [completed])

    useEffect(() => {
        localStorage.setItem('episodeProgress', JSON.stringify(episodeProgress))
    }, [episodeProgress])

    // Favorites helpers
    const addToFavorites = (movie) => {
        // Standardize media type before saving
        const media_type = movie.media_type || (movie.name || movie.first_air_date ? 'tv' : 'movie');
        const normalized = { ...movie, media_type };
        setFavorites(prev => [...prev.filter(m => m.id !== movie.id), normalized])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }
    
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    // Watchlists helpers
    const addToList = (movie, listName) => {
        const media_type = movie.media_type || (movie.name || movie.first_air_date ? 'tv' : 'movie');
        const normalized = { ...movie, media_type };

        // Remove from other watchlists to maintain single watchlist residency
        if (listName === 'watching') {
            setWatching(prev => [...prev.filter(m => m.id !== movie.id), normalized])
            setPlanToWatch(prev => prev.filter(m => m.id !== movie.id))
            setCompleted(prev => prev.filter(m => m.id !== movie.id))
        } else if (listName === 'planToWatch') {
            setPlanToWatch(prev => [...prev.filter(m => m.id !== movie.id), normalized])
            setWatching(prev => prev.filter(m => m.id !== movie.id))
            setCompleted(prev => prev.filter(m => m.id !== movie.id))
        } else if (listName === 'completed') {
            setCompleted(prev => [...prev.filter(m => m.id !== movie.id), normalized])
            setWatching(prev => prev.filter(m => m.id !== movie.id))
            setPlanToWatch(prev => prev.filter(m => m.id !== movie.id))
        }
    }

    const removeFromList = (movieId, listName) => {
        if (listName === 'watching') setWatching(prev => prev.filter(m => m.id !== movieId))
        else if (listName === 'planToWatch') setPlanToWatch(prev => prev.filter(m => m.id !== movieId))
        else if (listName === 'completed') setCompleted(prev => prev.filter(m => m.id !== movieId))
    }

    const removeFromAllWatchlists = (movieId) => {
        setWatching(prev => prev.filter(m => m.id !== movieId))
        setPlanToWatch(prev => prev.filter(m => m.id !== movieId))
        setCompleted(prev => prev.filter(m => m.id !== movieId))
    }

    const getMovieStatus = (movieId) => {
        if (watching.some(m => m.id === movieId)) return 'watching'
        if (planToWatch.some(m => m.id === movieId)) return 'planToWatch'
        if (completed.some(m => m.id === movieId)) return 'completed'
        return null
    }

    // Series episode tracking helpers
    const updateEpisodeProgress = (tvId, count) => {
        setEpisodeProgress(prev => ({
            ...prev,
            [tvId]: Math.max(0, count)
        }))
    }

    const getEpisodeProgress = (tvId) => {
        return episodeProgress[tvId] || 0
    }

    const value = {
        favorites,
        watching,
        planToWatch,
        completed,
        episodeProgress,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        addToList,
        removeFromList,
        removeFromAllWatchlists,
        getMovieStatus,
        updateEpisodeProgress,
        getEpisodeProgress
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}