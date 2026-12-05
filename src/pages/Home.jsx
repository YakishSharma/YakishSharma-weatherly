import { useEffect, useState } from "react";
import CitySelector from "../components/CitySelector";
import TemperatureToggle from "../components/TemperatureToggle";
import WeatherCard from "../components/WeatherCard";
import { fetchWeather } from "../services/weatherService";

export default function Home() {
  const [city, setCity] = useState(() => localStorage.getItem("weatherly-city") || "Kathmandu");
  const [unit, setUnit] = useState(() => localStorage.getItem("weatherly-unit") || "celsius");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weatherly-city", city);
  }, [city]);

  useEffect(() => {
    localStorage.setItem("weatherly-unit", unit);
  }, [unit]);

  useEffect(() => {
    let ignore = false;
    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const result = await fetchWeather(city);
        if (!ignore) setWeather(result);
      } catch (err) {
        if (!ignore) setError(err.message || "Something went wrong.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadWeather();
    return () => { ignore = true; };
  }, [city]);

  return (
    <div className="home-layout">
      <section className="intro">
        <p className="eyebrow">YOUR PERSONAL WEATHER ASSISTANT</p>
        <h1>Weather made <span>simple.</span></h1>
        <p>Stay updated with current weather conditions from cities around the world.</p>
      </section>

      <section className="dashboard panel">
        <CitySelector city={city} onCityChange={setCity} />
        <TemperatureToggle unit={unit} onUnitChange={setUnit} />
        {loading && <p className="status" role="status">Fetching weather information...</p>}
        {error && <p className="error" role="alert">{error}</p>}
        {!loading && !error && weather && <WeatherCard weather={weather} unit={unit} />}
        <p className="source-note">Weather information provided by Open-Meteo.</p>
      </section>
    </div>
  );
}