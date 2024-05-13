import { Routes, Route, Link } from "react-router-dom";
import CreateTripsHasMonsters from "../components/TripsHasMonsters/CreateTripsHasMonsters";
import TripsHasMonstersTable from "../components/TripsHasMonsters/TripsHasMonstersTable";
import UpdateTripsHasMonsters from "../components/TripsHasMonsters/UpdateTripsHasMonsters";

function TripsHasMonstersPage() {
  return (
    <div>
      <h1>TripsMonsters Intersection Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/tripshasmonsters">TripsMonsters Table</Link>
          </li>
          <li>
            <Link to="/tripshasmonsters/add">Add TripsMonsters</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<TripsHasMonstersTable />} />
        <Route path="/add" element={<CreateTripsHasMonsters />} />
        <Route path="/edit/:id" element={<UpdateTripsHasMonsters />} />
      </Routes>
    </div>
  );
}

export default TripsHasMonstersPage;
