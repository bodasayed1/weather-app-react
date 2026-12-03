import { useState } from "react";

function SearchBar({ onSearch, loading }) {
  const [cityName, setCityName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (cityName.trim() === "") return;
    onSearch(cityName.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        placeholder="City name"
        className="flex-1 min-w-0 px-3 py-2 rounded-md bg-white border border-sky-line dark:bg-navy-card dark:border-navy-line"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 rounded-md bg-navy text-white dark:bg-white dark:text-navy cursor-pointer disabled:opacity-50"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
