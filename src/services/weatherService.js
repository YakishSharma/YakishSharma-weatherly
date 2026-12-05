const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export function describeWeather(code) {
  const conditions = {
    0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 48: "Depositing rime fog",
    51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
    61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
    71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
    80: "Rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
    95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Heavy thunderstorm with hail"
  };
  return conditions[code] ?? "Weather conditions unavailable";
}

export async function fetchWeather(city) {
  const geoResponse = await fetch(
    `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );
  if (!geoResponse.ok) throw new Error("Unable to search for the selected city.");
  const geoData = await geoResponse.json();
  if (!geoData.results?.length) throw new Error("City not found. Please select another city.");

  const location = geoData.results[0];
  const params = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "temperature_2m,relative_humidity_2m,weather_code",
    timezone: "auto"
  });
  const weatherResponse = await fetch(`${FORECAST_URL}?${params}`);
  if (!weatherResponse.ok) throw new Error("Unable to retrieve weather information.");
  const weatherData = await weatherResponse.json();
  const current = weatherData.current;

  return {
    city: location.name,
    country: location.country,
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    condition: describeWeather(current.weather_code),
    time: current.time
  };
}