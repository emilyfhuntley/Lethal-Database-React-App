import { Routes, Route, Link, useLocation  } from "react-router-dom";
import { useState } from "react"; 
import CreateTrip from "../components/Trips/CreateTrip";
import TripsTable from "../components/Trips/TripsTable";
import UpdateTrip from "../components/Trips/UpdateTrip";
import { TbTablePlus } from "react-icons/tb";
import SearchBar from "../components/SearchBar/SearchBar";
function TripsPage() {
  const location = useLocation();
  const [inputText, setInputText] = useState("");
  return (
    <div>
      <h1>Trips Page</h1>
      <nav>
      <a>  <Link to="/trips">Trips Table</Link> </a> |
      </nav>
      <p><Link to="/trips/add" className='addTrip'><i className="tableIcon">< TbTablePlus  /></i>Add Trip</Link></p>
      <Routes>
      <Route path="/" element={<TripsTable searchText={inputText} />} />
        <Route path="/add" element={<CreateTrip />} />
        <Route path="/edit/:id" element={<UpdateTrip />} />
      </Routes>
      {location.pathname === "/trips" && (<SearchBar inputText={inputText} setInputText={setInputText} />
      )}
    </div>
  );
}

export default TripsPage;
