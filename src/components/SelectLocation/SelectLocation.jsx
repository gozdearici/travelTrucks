import "./SelectLocation.css";

const LOCATIONS = [
  { key: "ukraine-poltova", label: "Poltava, Ukraine" },
  { key: "ukraine-dnipro", label: "Dnipro, Ukraine" },
  { key: "ukraine-odesa", label: "Odesa, Ukraine" },
];

export default function SelectLocation() {
  return (
    <div className="select-location-input">
      <svg className="icon-map" width={20} height={20}>
        <use href="./icons.svg#icon-map"></use>
      </svg>
      <select name="location" placeholder="City">
        {LOCATIONS.map((city) => (
          <option key={city.key} value={city.label} className="city-label">
            {city.label}
          </option>
        ))}
      </select>
    </div>
  );
}
