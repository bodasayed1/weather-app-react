import { useContext } from "react";
import { Link } from "react-router";
import { ThemeContext } from "../context/ThemeContext";

function Navbar({ onOpenFavorites }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="flex items-center justify-between py-3 mb-6 border-b border-sky-line dark:border-navy-line">
      <div className="flex gap-4 font-semibold">
        <Link
          className="hover:text-navy text-navy-card dark:text-slate-400 dark:hover:text-slate-200"
          to="/"
        >
          Home
        </Link>
        <Link
          className="hover:text-navy text-navy-card dark:text-slate-400 dark:hover:text-slate-200"
          to="/favorites"
          onClick={onOpenFavorites}
        >
          Favorites
        </Link>
      </div>
      <button
        onClick={toggleTheme}
        className="px-3 py-1 rounded-md border border-navy dark:border-white cursor-pointer"
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </nav>
  );
}

export default Navbar;
