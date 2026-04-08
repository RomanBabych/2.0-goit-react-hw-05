import css from "./SearchForm.module.css";
import { FaSearch } from "react-icons/fa";
import { DotLoader } from "react-spinners";

export default function SearchForm({
  inputValue,
  onSetValue,
  onSetQuery,
  loading,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSetQuery(inputValue.trim());
    e.target.elements.queryInput.blur();
  };
  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <input
        className={css.formInput}
        name="queryInput"
        value={inputValue}
        onChange={(e) => {
          onSetValue(e.target.value);
        }}
        type="text"
        placeholder="Find movie..."
        autoComplete="off"
        required
      />
      <button className={css.formBtn} type="submit" disabled={loading}>
        {loading ? <DotLoader size={14} color="#052c44" /> : <FaSearch />}
      </button>
    </form>
  );
}
