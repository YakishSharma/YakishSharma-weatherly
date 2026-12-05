export default function WeatherCard({ weather, unit }) {
  const temperature = unit === "fahrenheit"
    ? (weather.temperature * 9 / 5) + 32
    : weather.temperature;
  const rounded = Math.round(temperature * 10) / 10;

  return (
    <section className="weather-card" aria-live="polite">
      <p className="eyebrow">CURRENT CONDITIONS</p>
      <h2>{weather.city}, {weather.country}</h2>
      <div className="temperature">{rounded}°{unit === "celsius" ? "C" : "F"}</div>
      <p className="condition">{weather.condition}</p>
      <div className="weather-stats">
        <div><span>Humidity</span><strong>{weather.humidity}%</strong></div>
        <div><span>Updated</span><strong>{weather.time.replace("T", " ").slice(0, 16)}</strong></div>
      </div>
    </section>
  );
}