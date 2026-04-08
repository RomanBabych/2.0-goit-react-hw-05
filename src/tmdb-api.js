import axios from "axios";

axios.defaults.baseURL = "https://api.themoviedb.org";

const accessToken =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1MjQ4ZTFhYmYwYzZhZmFjMWZhYThhMzRhYzllYjQzYiIsIm5iZiI6MTY3ODM4NjAxNy44MTUsInN1YiI6IjY0MGEyMzYxMzJjYzJiMDBhMjBhYjk4YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VLnGieWyBhUlpowpTdf7ZW7F0KYGWgwzsbJFvizG-Ck";

const options = {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
};

export const fetchTrendingMovies = async () => {
  const response = await axios("/3/trending/movie/day", options);

  return response.data.results;
};

export const fetchMoviebyId = async (movieId) => {
  const { data } = await axios(`/3/movie/${movieId}`, options);

  return data;
};

export const fetchMoviesByQuerry = async (query) => {
  const response = await axios(`/3/search/movie?query=${query}`, options);

  return response.data.results;
};

export const fetchMovieCastById = async (movieId) => {
  const response = await axios(`/3/movie/${movieId}/credits`, options);

  return response.data.cast;
};

export const fetchMovieReviewsById = async (movieId) => {
  const response = await axios(`/3/movie/${movieId}/reviews`, options);

  return response.data.results;
};

export const fetchTopRatedMovies = async () => {
  const response = await axios("/3/movie/top_rated", options);
  console.log(response.data.results);

  return response.data.results;
};
