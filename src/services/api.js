const API_KEY = "896447239486443";
const BASE_URL = "cloudinary://896447239486443:5b2409_dPLjcn5aV96Lw3CT4u7s@dnuifolp2";


export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent}`);
    const data = await response.json();
    return data.results
};