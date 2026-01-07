import { Route, Routes } from "react-router-dom";
import Hero from "../pages/Hero/Hero";
import Catalog from "../pages/Catalog/Catalog";

const Switches = () => (
  <Routes>
    <Route exact path="/" element={<Hero />} />
    <Route path="/catalog" element={<Catalog />} />
  </Routes>
);

export default Switches;
