import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <h1 className="hero-header">Campers of your dreams</h1>
          <p className="hero-description">You can find everything you want in our catalog</p>
          <button
            className="hero-view-button"
            onClick={() => {
              navigate("/catalog");
            }}
          >
            View Now
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
