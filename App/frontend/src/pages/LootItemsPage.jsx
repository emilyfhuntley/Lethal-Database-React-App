import { Routes, Route, Link } from "react-router-dom";
import CreateLootItem from "../components/LootItems/CreateLootItem";
import LootItemsTable from "../components/LootItems/LootItemsTable";
import UpdateLootItem from "../components/LootItems/UpdateLootItem";

function LootItemsPage() {
  return (
    <div>
      <h1>Loot Items Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/lootitems">Loot Items Table</Link>
          </li>
          <li>
            <Link to="/lootitems/add">Add Loot Item</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<LootItemsTable />} />
        <Route path="/add" element={<CreateLootItem />} />
        <Route path="/edit/:id" element={<UpdateLootItem />} />
      </Routes>
    </div>
  );
}

export default LootItemsPage;
