import TrendingMoviesList from "../../components/TrendingMoviesList/TrendingMoviesList";
import TopMovieCard from "../../components/TopMovieCard/TopMovieCard";
import { fetchTrendingMovies } from "../../tmdb-api";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchTopRatedMovies } from "../../tmdb-api";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderModule from "react-slick";
import css from "./HomePage.module.css";

const Slider = SliderModule.default;

const sliderSettings = {
  dots: true,
  arrows: true,
  infinite: true,
  speed: 1000,
  slidesToShow: 10,
  slidesToScroll: 10,
};

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [topMovies, setTopMovies] = useState([]);

  const location = useLocation();

  useEffect(() => {
    const getTopRatedMovies = async () => {
      const data = await fetchTopRatedMovies();
      console.log(data);
      setTopMovies(data);
    };
    getTopRatedMovies();
  }, []);

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        const data = await fetchTrendingMovies();
        setMovies(data);
      } catch (error) {
        console.log(error);
      }
    };
    getTrendingMovies();
  }, []);

  return (
    <div className={css.container}>
      <h3 className={css.topRatedTitle}>Top rated</h3>
      {topMovies.length > 0 && (
        <div className={css.sliderWrapper}>
          <Slider className={css.slider} {...sliderSettings}>
            {topMovies.map((movie) => {
              return (
                <div className={css.topMovieWrapper} key={movie.id}>
                  <Link
                    to={`/movies/${movie.id}`}
                    className={css.detailsLink}
                    state={location}
                  >
                    <TopMovieCard movie={movie} />
                  </Link>
                </div>
              );
            })}
          </Slider>
        </div>
      )}

      <h3 className={css.trendingTitle}>Trending today</h3>
      <TrendingMoviesList items={movies} />
    </div>
  );
}
