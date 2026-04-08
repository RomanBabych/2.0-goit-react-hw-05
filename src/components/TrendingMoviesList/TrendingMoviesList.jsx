import css from "./TrendingMoviesList.module.css";
import TrendingMovieCard from "../TrendingMovieCard/TrendingMovieCard";
import { Link, useLocation } from "react-router-dom";

export default function TrendingMoviesList({ items }) {
  const location = useLocation();

  return (
    <ul className={css.moviesList}>
      {items.map((movie) => {
        return (
          <li className={css.moviesListItem} key={movie.id}>
            <Link
              to={`/movies/${movie.id}`}
              className={css.detailsLink}
              state={location}
            >
              <TrendingMovieCard movie={movie} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
