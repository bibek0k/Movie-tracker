const API_KEY = '9d6c3c40556ea409238ae03e5b78eb52';
const BASE_URL = 'https://api.themoviedb.org/3';

export const getPopulerMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
};

export const searchMulti = async (query) => {
    const response = await fetch(`${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    // Filter out people, keep only movie and tv types
    return (data.results || []).filter(item => item.media_type === 'movie' || item.media_type === 'tv');
};

export const getPopularTVShows = async () => {
    const response = await fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
};

export const getMovieDetails = async (id) => {
    const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch movie details");
    return await response.json();
};

export const getTVDetails = async (id) => {
    const response = await fetch(`${BASE_URL}/tv/${id}?api_key=${API_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch TV details");
    return await response.json();
};

export const getCollection = async (id) => {
    const response = await fetch(`${BASE_URL}/collection/${id}?api_key=${API_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch collection details");
    return await response.json();
};

export const getRecommendations = async (mediaType, id) => {
    const response = await fetch(`${BASE_URL}/${mediaType}/${id}/recommendations?api_key=${API_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch recommendations");
    const data = await response.json();
    return data.results;
};

export const getCredits = async (mediaType, id) => {
    const response = await fetch(`${BASE_URL}/${mediaType}/${id}/credits?api_key=${API_KEY}`);
    if (!response.ok) throw new Error("Failed to fetch credits");
    return await response.json();
};