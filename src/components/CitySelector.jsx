const cities = ["Kathmandu", "London", "New York", "Tokyo", "Sydney", "Dubai"];

export default function CitySelector({ city, onCityChange }) {
  return (
    <div className="field">
      <label htmlFor="city">Select your city</label>
      <select id="city" value={city} onChange={(event) => onCityChange(event.target.value)}>
        {cities.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
    </div>
  );
}