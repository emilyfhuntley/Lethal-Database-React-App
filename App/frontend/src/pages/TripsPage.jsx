import { Routes, Route, Link } from "react-router-dom";
import CreateTrip from "../components/Trips/CreateTrip";
import TripsTable from "../components/Trips/TripsTable";
import UpdateTrip from "../components/Trips/UpdateTrip";
import { TbTablePlus } from "react-icons/tb";

function TripsPage() {
  return (
    <div>
      <h1>Trips Page</h1>
      <nav>
      <a>  <Link to="/trips">Trips Table</Link> </a> |
      </nav>
      <p><Link to="/trips/add" className='addTrip'><i className="tableIcon">< TbTablePlus  /></i>Add Trip</Link></p>
      <Routes>
        <Route path="/" element={<TripsTable />} />
        <Route path="/add" element={<CreateTrip />} />
        <Route path="/edit/:id" element={<UpdateTrip />} />
      </Routes>
    </div>
  );
}

export default TripsPage;
