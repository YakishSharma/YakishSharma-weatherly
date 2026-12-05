export default function TemperatureToggle({ unit, onUnitChange }) {
  return (
    <div className="unit-control" aria-label="Temperature unit">
      <span>Temperature unit</span>
      <div>
        <button type="button" className={unit === "celsius" ? "active" : ""} onClick={() => onUnitChange("celsius")} aria-pressed={unit === "celsius"}>°C</button>
        <button type="button" className={unit === "fahrenheit" ? "active" : ""} onClick={() => onUnitChange("fahrenheit")} aria-pressed={unit === "fahrenheit"}>°F</button>
      </div>
    </div>
  );
}