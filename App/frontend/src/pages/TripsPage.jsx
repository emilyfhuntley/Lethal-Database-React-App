import { Routes, Route, Link } from "react-router-dom";
import CreateTrip from "../components/Trips/CreateTrip";
import TripsTable from "../components/Trips/TripsTable";
import UpdateTrip from "../components/Trips/UpdateTrip";

function TripsPage() {
  return (
    <div>
      <h1>Trips Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/trips">Trips Table</Link>
          </li>
          <li>
            <Link to="/trips/add">Add Trip</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<TripsTable />} />
        <Route path="/add" element={<CreateTrip />} />
        <Route path="/edit/:id" element={<UpdateTrip />} />
      </Routes>
    </div>
  );
}

export default TripsPage;
