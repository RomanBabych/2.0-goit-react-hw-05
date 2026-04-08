import css from "./Navigation.module.css";
import { NavLink } from "react-router-dom";
import clsx from "clsx";

const makeNavLinkClass = ({ isActive }) => {
  return clsx(css.link, {
    [css.active]: isActive,
  });
};

export default function Navigation() {
  return (
    <header className={css.header}>
      <div className={css.contentWrapper}>
        <h1>TMDB</h1>
        <nav className={css.nav}>
          <NavLink to="/" className={makeNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={makeNavLinkClass}>
            Movies
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
