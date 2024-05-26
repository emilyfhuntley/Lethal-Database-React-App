//Citation for the following TripsHasLootItemsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateTripsHasLootItems from "../components/TripsHasLootItems/CreateTripsHasLootItems";
import TripsHasLootItemsTable from "../components/TripsHasLootItems/TripsHasLootItemsTable";
import UpdateTripsHasLootItems from "../components/TripsHasLootItems/UpdateTripsHasLootItems";

function TripsHasLootItemsPage() {
  return (
    <div>
      <h1>TripsLootItems Intersection Page</h1>
      <nav>

      {/* <a> <Link to="/tripshaslootitems">TripsLootItems Table</Link> </a> |

      <a> <Link to="/tripshaslootitems/add">Add TripsLootItems</Link> </a> | */}

      </nav>
      <Routes>
        <Route path="/" element={<TripsHasLootItemsTable />} />
        <Route path="/add" element={<CreateTripsHasLootItems />} />
        <Route path="/edit/:id" element={<UpdateTripsHasLootItems />} />
      </Routes>
    </div>
  );
}

export default TripsHasLootItemsPage;
