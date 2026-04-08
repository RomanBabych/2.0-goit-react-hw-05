import { useEffect, useState, useRef } from "react";
import css from "./MovieCast.module.css";
import { fetchMovieCastById } from "../../tmdb-api";
import { useParams } from "react-router-dom";
import { getActorImage } from "../../utils/getActorImage";

export default function MovieCast() {
  const castListRef = useRef(null);
  const [cast, setCast] = useState([]);
  const { movieId } = useParams();
  const BASE_URL = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    const getMovieCast = async () => {
      const data = await fetchMovieCastById(movieId);
      setCast(data);
    };
    getMovieCast();
  }, [movieId]);

  useEffect(() => {
    if (cast.length > 0 && castListRef.current) {
      castListRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [cast]);

  return (
    <div className={css.castWrapper} ref={castListRef}>
      <ul className={css.castList}>
        {cast.map((actor) => {
          return (
            <li key={actor.id}>
              <div className={css.cardContentWrapper}>
                <img src={getActorImage(actor)} alt={actor.character} />
                <p title={actor.original_name}>
                  {actor.original_name.length > 20
                    ? actor.original_name.slice(0, 19) + "..."
                    : actor.original_name}
                </p>
                <p title={actor.character}>
                  {actor.character.length > 20
                    ? actor.character.slice(0, 20) + "..."
                    : actor.character}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
