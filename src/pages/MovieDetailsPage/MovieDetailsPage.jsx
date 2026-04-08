import { useEffect, useState } from "react";
import css from "./MovieDetailsPage.module.css";
import { useLocation, useParams } from "react-router-dom";
import { fetchMoviebyId } from "../../tmdb-api";
import MovieDetailCard from "../../components/MovieDetailCard/MovieDetailCard";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const getMovieDetails = async () => {
      try {
        const data = await fetchMoviebyId(movieId);
        setMovie(data);
      } catch (error) {
        console.log(error);
      }
    };

    getMovieDetails();
  }, [movieId]);

  if (!movie) {
    return null;
  }

  return (
    <div className={css.container}>
      <Link to={location.state ?? "/movies"} className={css.backLink}>
        <FaArrowLeft size={10} />
        Go back
      </Link>

      <h2
        className={css.movieTitle}
      >{`${movie.title} (${movie.release_date ? movie.release_date.slice(0, 4) : "Unknown"})`}</h2>
      <MovieDetailCard movie={movie} />
    </div>
  );
}
