import React from "react";
import SelectLocation from "../../components/SelectLocation/SelectLocation";
import "./Catalog.css";
import FilterVehicleEquipment from "../../components/Filters/FilterVehicleEquipment";
import FilterVehicleType from "../../components/Filters/FilterVehicleType";

const Catalog = () => {
  return (
    <div className="catalog-container">
      <div className="catalog-container-left">
        <div className="location-select-section">
          <p>Location</p>
          <SelectLocation />
        </div>

        <div className="filter-section">
          <p>Filters</p>
          <FilterVehicleEquipment />
          <FilterVehicleType />
        </div>

        <button className="search-button">Search</button>
      </div>
      <div className="catalog-container-right">
        <div className="vehicle-card">
          <div className="vehicle-card-left">
            <img className="vehicle-card-image" src="https://ftp.goit.study/img/campers-test-task/2-1.webp" alt="" />
          </div>
          <div className="vehicle-card-right">
            <div className="vehicle-card-top">
              <p className="vehicle-name">Mavericks</p>
              <div className="vehicle-card-top-right">
                <span className="vehicle-price">€8000.00</span>
                <svg className="filter-icon" aria-hidden="true">
                  <use href={"./icons.svg#icon-heart"} />
                </svg>
              </div>
            </div>
            <div className="review-location-field">
              <div className="review-location-field-left">
                <svg className="icon-star" aria-hidden="true">
                  <use href={"./icons.svg#icon-rating_star"} />
                </svg>
                <span>4.4(2 Reviews)</span>
              </div>
              <div className="review-location-field-right">
                <svg className="icon-map-2" aria-hidden="true">
                  <use href={"./icons.svg#icon-map"} />
                </svg>
                <span>Kyiv, Ukraine</span>
              </div>
            </div>
            <p className="vehicle-description">Embrace simplicity and freedom with the Mavericks panel truck...</p>
            <div className="vehicle-badges">
              <div className="vehicle-badge-item">
                <svg className="icon-automatic" aria-hidden="true" width="20" height="20">
                  <use href={"./icons.svg#icon-diagram"} />
                </svg>
                <span>Automatic</span>
              </div>
              <div className="vehicle-badge-item">
                <svg className="icon-petrol" aria-hidden="true" width="20" height="20">
                  <use href={"./icons.svg#icon-fuel-pump"} />
                </svg>
                <span>Petrol</span>
              </div>
            </div>
            <button className="show-more-button">Show More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
