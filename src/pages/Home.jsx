import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";

const geoUrl = import.meta.env.VITE_GEO_URL;
const weatherUrl = import.meta.env.VITE_WEATHER_URL;

async function getCity(cityName) {
  const response = await fetch(
    `${geoUrl}/search?name=${encodeURIComponent(cityName)}&count=1`,
  );
  if (!response.ok) {
    throw new Error("Could not search for the city");
  }
  const data = await response.json();
  if (!data.results) {
    throw new Error("City not found");
  }
  const { name, country, latitude, longitude } = data.results[0];
  return { name, country, latitude, longitude };
}

async function fetchWeather(place) {
  const response = await fetch(
    `${weatherUrl}/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,
  );
  if (!response.ok) {
    throw new Error("Could not get the weather");
  }
  const data = await response.json();
  return data.current;
}

function Home({ selectedCity }) {
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDefaultCity() {
      try {
        const place = selectedCity || (await getCity("Alexandria"));
        const current = await fetchWeather(place);
        setCity(place);
        setWeather(current);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDefaultCity();
  }, [selectedCity]);

  async function handleSearch(cityName) {
    setLoading(true);
    setError("");
    try {
      const place = await getCity(cityName);
      const current = await fetchWeather(place);
      setCity(place);
      setWeather(current);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SearchBar loading={loading} onSearch={handleSearch} />
      {loading && <p className="text-center">Loading...</p>}
      {error && (
        <p className="text-center text-red-600 dark:text-red-400">{error}</p>
      )}
      {!loading && weather && <WeatherCard city={city} weather={weather} />}
    </div>
  );
}

export default Home;
