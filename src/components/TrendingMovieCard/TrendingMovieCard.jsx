import css from "./TrendingMovieCard.module.css";
import clsx from "clsx";
import { FaStar } from "react-icons/fa";
import { MdOutlinePlayCircleOutline } from "react-icons/md";

export default function TrendingMovieCard({ movie }) {
  const BASE_URL = "https://image.tmdb.org/t/p/w500";
  const poster = movie.poster_path
    ? `${BASE_URL}${movie.poster_path}`
    : "https://baxterhomes.co.uk/wp-content/uploads/elementor/thumbs/COMING-SOON-r2f4a984om6mky5jayj0t95v4laad3zbdg1lhskzcw.jpg";
  const title =
    movie.title.length >= 28 ? movie.title.slice(0, 18) + "..." : movie.title;
  const date = movie.release_date ? movie.release_date.slice(0, 4) : "Unknown";
  const makeRatingStyle = clsx(css.rating, {
    [css.redRating]: movie.vote_average < 5,
    [css.yellowRating]: movie.vote_average >= 5 && movie.vote_average < 7,
    [css.greenRating]: movie.vote_average >= 7,
  });
  return (
    <div className={css.cardWrapper}>
      <img className={css.moviePoster} src={poster} alt="" />
      <p className={css.movieTitle} title={movie.title}>
        {`${title} (${date})`}
      </p>
      <span className={makeRatingStyle}>
        <FaStar />
        {movie.vote_average.toFixed(1)}
      </span>
      <span className={css.overlay}>
        <MdOutlinePlayCircleOutline size={70} />
        <p>View details</p>
      </span>
    </div>
  );
}
