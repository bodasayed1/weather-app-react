import { Link } from "react-router";
import { useFavoritesStore } from "../store/favoritesStore";

function Favorites({ onSelect }) {
  const favorites = useFavoritesStore((state) => state.favorites);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  if (favorites.length === 0) {
    return <p className="text-center">No favorite cities yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {favorites.map((item) => (
        <li
          key={`${item.latitude},${item.longitude}`}
          className="flex gap-2 p-3 rounded-md bg-white border border-sky-line dark:bg-navy-card dark:border-navy-line"
        >
          <Link to="/" onClick={() => onSelect(item)} className="flex-1">
            {item.name}, {item.country}
          </Link>
          <button
            onClick={() => removeFavorite(item)}
            className="text-red-600 dark:text-red-400 cursor-pointer"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Favorites;
