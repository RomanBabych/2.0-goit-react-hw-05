import css from "./MovieReviews.module.css";
import { fetchMovieReviewsById } from "../../tmdb-api";
import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { format, parseISO } from "date-fns";

export default function MovieReviews() {
  const [reviews, setReviews] = useState([]);
  const { movieId } = useParams();
  const reviewsListRef = useRef(null);
  const noReviewsRef = useRef(null);
  const BASE_URL = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    const getMovieReviews = async () => {
      const data = await fetchMovieReviewsById(movieId);
      setReviews(data);
    };

    getMovieReviews();
  }, [movieId]);

  useEffect(() => {
    if (reviews.length > 0 && reviewsListRef.current) {
      reviewsListRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [reviews]);

  useEffect(() => {
    if (reviews.length === 0 && noReviewsRef.current) {
      noReviewsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [reviews]);

  return (
    <div className={css.reviewsWrapper}>
      {reviews.length > 0 ? (
        <ul className={css.reviewsList} ref={reviewsListRef}>
          {reviews.map((review) => {
            const formattedDate = format(
              parseISO(review.created_at),
              "dd-MM-yyyy",
            );
            return (
              <li key={review.id}>
                <div className={css.authorContent}>
                  <img
                    src={
                      review.author_details.avatar_path
                        ? `${BASE_URL}${review.author_details.avatar_path}`
                        : "https://dentistry.osu.edu/sites/default/files/styles/square_1x1/public/2024-08/PlaceholderBuckeyeLeaf.jpg?h=a7e6d17b&itok=6_ViCewE"
                    }
                    alt={review.id}
                  />
                  <p>{review.author_details.username}</p>
                </div>
                <div>
                  <p
                    className={css.cursive}
                  >{`Published on ${formattedDate.replace(/-/g, ".")} at ${review.created_at.slice(11, 16)}`}</p>
                  <p>{review.content}</p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={css.noReviews} ref={noReviewsRef}>
          No reviews found
        </p>
      )}
    </div>
  );
}
