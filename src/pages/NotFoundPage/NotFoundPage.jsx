import { Link } from "react-router-dom";
import { FaRegSadTear } from "react-icons/fa";
import css from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={css.container}>
      <div className={css.notificationWrapper}>
        <h2>Page is not found</h2>
        <FaRegSadTear size={100} />
        <p>
          Please, return to the{"  "}
          <Link to="/" className={css.homeLink}>
            Home page
          </Link>
        </p>
      </div>
    </div>
  );
}
