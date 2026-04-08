import { NavLink, Outlet, useLocation } from "react-router-dom";
import css from "./MovieDetailCard.module.css";
import clsx from "clsx";
import { format, parseISO } from "date-fns";

export default function MovieDetailCard({ movie }) {
  const location = useLocation();
  const makeNavLinkClass = ({ isActive }) => {
    return clsx(css.link, {
      [css.active]: isActive,
    });
  };
  const BASE_URL = "https://image.tmdb.org/t/p/w500";
  const poster = movie.poster_path
    ? `${BASE_URL}${movie.poster_path}`
    : "https://baxterhomes.co.uk/wp-content/uploads/elementor/thumbs/COMING-SOON-r2f4a984om6mky5jayj0t95v4laad3zbdg1lhskzcw.jpg";

  const date = movie.release_date ? movie.release_date.slice(0, 4) : "Unknown";

  const formattedDate = format(
    parseISO(movie.release_date),
    "dd-MM-yyyy",
  ).replace(/-/g, ".");

  const worldReleaseDate = movie.release_date ? formattedDate : "Unknown";

  const country = movie.origin_country ? movie.origin_country : "Unknown";
  const genre =
    movie.genres.length > 0
      ? movie.genres.map((g) => g.name).join(", ")
      : "Unknown";
  const overview = movie.overview ? movie.overview : "Unknown";
  const tagline = movie.tagline ? movie.tagline : "Unknown";
  return (
    <>
      <div className={css.detailsCard}>
        <div className={css.contentWrapper}>
          <div className={css.posterWrapper}>
            <img src={poster} alt="" />
          </div>
          <div className={css.description}>
            <p>
              <strong>Year:</strong> {date}
            </p>
            <p>
              <strong>World release date:</strong> {worldReleaseDate}
            </p>
            <p>
              <strong>Country:</strong> {country}
            </p>
            <p>
              <strong>Genre:</strong> {genre}
            </p>
            <p>
              <strong>Rating:</strong> {movie.vote_average.toFixed(1)} (
              {movie.vote_count})
            </p>
            <p>
              <strong>Overview:</strong> {overview}
            </p>
            <p>
              <strong>Budget:</strong> ${movie.budget}
            </p>
            <p>
              <strong>Tagline:</strong> {tagline}
            </p>
            <hr />
            <p>Additional information:</p>
            <ul className={css.additionalList}>
              <li className={css.additionalListItem}>
                <NavLink
                  to={"cast"}
                  state={location.state}
                  className={makeNavLinkClass}
                >
                  Cast
                </NavLink>
              </li>
              <li className={css.additionalListItem}>
                <NavLink
                  to={"reviews"}
                  state={location.state}
                  className={makeNavLinkClass}
                >
                  Reviews
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Outlet />
    </>
  );
}
