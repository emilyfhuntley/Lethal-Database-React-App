//Citation for the following TripsHasMonstersPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateTripsHasMonsters from "../components/TripsHasMonsters/CreateTripsHasMonsters";
import TripsHasMonstersTable from "../components/TripsHasMonsters/TripsHasMonstersTable";
import UpdateTripsHasMonsters from "../components/TripsHasMonsters/UpdateTripsHasMonsters";

function TripsHasMonstersPage() {
  return (
    <div>
      <h1>TripsMonsters Intersection Page</h1>
      <nav>

          {/* <a> <Link to="/tripshasmonsters">TripsMonsters Table</Link> </a> | */}

          {/* <a> <Link to="/tripshasmonsters/add">Add TripsMonsters</Link> </a> | */}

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
