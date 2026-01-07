import "./Header.css";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className="header">
        <div className="header-container">
          <svg className="icon-TravelTrucks" width={136} height={15}>
            <use href="./icons.svg#icon-TravelTrucks"></use>
          </svg>
          <nav className="navbar-container">
            <NavLink to="/" end className={({ isActive }) => `navbar-link ${isActive ? "navbar__link--active" : ""}`}>
              Home
            </NavLink>
            <NavLink
              to="/catalog"
              className={({ isActive }) => `navbar-link ${isActive ? "navbar__link--active" : ""}`}
            >
              Catalog
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
