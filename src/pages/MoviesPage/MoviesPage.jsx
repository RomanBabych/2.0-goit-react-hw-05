import { fetchMoviesByQuerry } from "../../tmdb-api";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DotLoader } from "react-spinners";
import { BiSolidConfused } from "react-icons/bi";
import { MdLiveTv } from "react-icons/md";
import SearchForm from "../../components/SearchForm/SearchForm";
import TrendingMoviesList from "../../components/TrendingMoviesList/TrendingMoviesList";
import css from "./MoviesPage.module.css";

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") || "";

  useEffect(() => {
    setInputValue(query);
  }, [query]);

  useEffect(() => {
    if (!query) {
      return;
    }

    const getMoviesByQuery = async () => {
      try {
        setIsLoading(true);
        setMovies([]);
        const data = await fetchMoviesByQuerry(query);
        setMovies(data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    getMoviesByQuery();
  }, [query]);

  const handleSearch = (newQuery) => {
    setSearchParams({ query: newQuery });
  };

  return (
    <div className={css.container}>
      <SearchForm
        inputValue={inputValue}
        onSetValue={setInputValue}
        onSetQuery={handleSearch}
        loading={isLoading}
      />
      {isLoading && (
        <div className={css.loaderWrapper}>
          <DotLoader color="#7fd1b2" size={100} />
        </div>
      )}

      {movies.length > 0 && <TrendingMoviesList items={movies} />}
      {!isLoading && movies.length === 0 && query && (
        <div className={css.noResults}>
          <BiSolidConfused size={100} color="#7fd1b2" />
          <p>No movies found. Try another search.</p>
        </div>
      )}
      {!isLoading && movies.length === 0 && !query && (
        <div className={css.emptyState}>
          <MdLiveTv size={100} color="#7fd1b2" />
          <p>Your movie adventure starts here</p>
        </div>
      )}
    </div>
  );
}
