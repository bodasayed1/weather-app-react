import { useFavoritesStore } from "../store/favoritesStore";
import { getWeatherEmoji } from "../utils/weatherCode";

function WeatherCard({ city, weather }) {
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const isLoved = favorites.some(
    (item) =>
      item.latitude === city.latitude && item.longitude === city.longitude,
  );
  const weatherEmoji = getWeatherEmoji(weather.weather_code);

  return (
    <div className="p-5 rounded-md bg-white border border-sky-line dark:bg-navy-card dark:border-navy-line">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">{city.name}</h2>
          <p>{city.country}</p>
        </div>
        <button
          onClick={() => toggleFavorite(city)}
          aria-label="Toggle favorite"
          className={`cursor-pointer ${isLoved ? "text-red-500" : ""}`}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill={isLoved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M12 21C12 21 3 15 3 8.5C3 5.5 5.2 3.5 7.8 3.5C9.6 3.5 11.2 4.5 12 6C12.8 4.5 14.4 3.5 16.2 3.5C18.8 3.5 21 5.5 21 8.5C21 15 12 21 12 21Z" />
          </svg>
        </button>
      </div>

      <div className="text-center my-6">
        <p className="text-6xl">{weatherEmoji.emoji}</p>
        <p className="text-4xl font-bold mt-3">{weather.temperature_2m}°C</p>
        <p>{weatherEmoji.label}</p>
      </div>

      <div className="flex justify-between pt-3 border-t border-sky-line dark:border-navy-line">
        <p>Humidity: {weather.relative_humidity_2m}%</p>
        <p>Wind: {weather.wind_speed_10m} km/h</p>
      </div>
    </div>
  );
}

export default WeatherCard;
