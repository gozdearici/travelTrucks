import React, { useState } from "react";
import "./FilterVehicleEquipment.css";

const EQUIPMENT_DATA = [
  { id: "ac", label: "AC", iconId: "icon-wind" },
  { id: "automatic", label: "Automatic", iconId: "icon-diagram" },
  { id: "kitchen", label: "Kitchen", iconId: "icon-cup-hot" },
  { id: "tv", label: "TV", iconId: "icon-tv" },
  { id: "bathroom", label: "Bathroom", iconId: "icon-ph_shower" },
];

const FilterVehicleEquipment = () => {
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelection = (id) => {
    setSelectedItems((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  };

  return (
    <div className="filter-vehicle-equipment-section">
      <p>Vehicle equipment</p>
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
        {EQUIPMENT_DATA.map((item) => (
          <div
            key={item.id}
            className={`filter-item ${selectedItems.includes(item.id) ? "active" : ""}`}
            htmlFor={item.id}
            onClick={() => toggleSelection(item.id)}
          >
            <svg className="filter-icon" aria-hidden="true">
              <use href={`./icons.svg#${item.iconId}`} />
            </svg>
            <span className="label-text">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterVehicleEquipment;
