import { Routes, Route, Link } from "react-router-dom";
import CreatePlanet from "../components/bsg_planet/CreatePlanet";
import PlanetTable from "../components/bsg_planet/PlanetTable";
import UpdatePlanet from "../components/bsg_planet/UpdatePlanet";

function PlanetPage() {
  return (
    <div>
      <h1>BSG Planet Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/planets">BSG Planet Table</Link>
          </li>
          <li>
            <Link to="/planets/add">Add BSG Planet</Link> 
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<PlanetTable />} />
        <Route path="/add" element={<CreatePlanet />} />
        <Route path="/edit/:id" element={<UpdatePlanet />} />
      </Routes>
    </div>
  );
}

export default PlanetPage;
