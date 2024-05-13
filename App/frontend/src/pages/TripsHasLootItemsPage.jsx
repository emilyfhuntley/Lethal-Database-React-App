import { Routes, Route, Link } from "react-router-dom";
import CreateTripsHasLootItems from "../components/TripsHasLootItems/CreateTripsHasLootItems";
import TripsHasLootItemsTable from "../components/TripsHasLootItems/TripsHasLootItemsTable";
import UpdateTripsHasLootItems from "../components/TripsHasLootItems/UpdateTripsHasLootItems";

function TripsHasLootItemsPage() {
  return (
    <div>
      <h1>TripsLootItems Intersection Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/tripshaslootitems">TripsLootItems Table</Link>
          </li>
          <li>
            <Link to="/tripshaslootitems/add">Add TripsLootItems</Link>
          </li>
        </ul>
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
