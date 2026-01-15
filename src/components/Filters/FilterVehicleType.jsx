import React, { useState } from "react";
import "./FilterVehicleType.css";

const TYPE_DATA = [
  { id: "van", label: "Van", iconId: "icon-van" },
  { id: "fully", label: "Fully Integrated", iconId: "icon-fully_integrated" },
  { id: "alcove", label: "Alcove", iconId: "icon-alcove" },
];

const FilterVehicleType = () => {
  const [selectedItem, setSelectedItem] = useState([]);

  const toggleSelection = (id) => {
    console.log("Seçilen ID:", id);
    setSelectedItem((prev) => (prev.includes(id) ? [] : [id]));
  };

  return (
    <div className="filter-vehicle-equipment-section">
      <p>Vehicle type</p>
      <svg
        className="divider-line"
        width="360"
        height="1"
        viewBox="0 0 360 1"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 0.5H360" stroke="#DADDE1" />
      </svg>
      <div className="equipment-grid">
        {TYPE_DATA.map((item) => (
          <div
            key={item.id}
            className={`filter-type-item ${selectedItem.includes(item.id) ? "active" : ""}`}
            htmlFor={item.id}
            onClick={() => toggleSelection(item.id)}
          >
            <svg className="filter-type-icon" aria-hidden="true">
              <use href={`./icons.svg#${item.iconId}`} />
            </svg>
            <span className="label-type-text">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterVehicleType;
