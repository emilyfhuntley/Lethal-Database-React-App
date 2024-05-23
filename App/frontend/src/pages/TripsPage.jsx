//Citation for the following TripsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link, useLocation  } from "react-router-dom";
import { useState } from "react"; 
import CreateTrip from "../components/Trips/CreateTrip";
import TripsTable from "../components/Trips/TripsTable";
import UpdateTrip from "../components/Trips/UpdateTrip";
import { TbTablePlus } from "react-icons/tb";
import SearchBar from "../components/SearchBar/SearchBar";

function TripsPage() {
  const location = useLocation();
  const [inputText, setInputText] = useState(""); // state variable to hold current term being searched for in employee search table
  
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
      {/*Only render search bar component on /trips page. Pass user input search text and its set function */}
      {location.pathname === "/trips" && (<SearchBar inputText={inputText} setInputText={setInputText} /> 
      )}
    </div>
  );
}

export default TripsPage;
