import { Routes, Route, Link } from "react-router-dom";
import CreateMoon from "../components/Moons/CreateMoon";
import MoonsTable from "../components/Moons/MoonsTable";
import UpdateMoon from "../components/Moons/UpdateMoon";

function MoonsPage() {
  return (
    <div>
      <h1>Moons Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/moons">Moons Table</Link>
          </li>
          <li>
            <Link to="/moons/add">Add Moon</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<MoonsTable />} />
        <Route path="/add" element={<CreateMoon />} />
        <Route path="/edit/:id" element={<UpdateMoon />} />
      </Routes>
    </div>
  );
}

export default MoonsPage;
