//Citation for the following LootItemsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateLootItem from "../components/LootItems/CreateLootItem";
import LootItemsTable from "../components/LootItems/LootItemsTable";
import UpdateLootItem from "../components/LootItems/UpdateLootItem";

function LootItemsPage() {
  return (
    <div>
      <h1>Loot Items Page</h1>
      <nav>
          <a>  <Link to="/lootitems">Loot Items Table</Link> </a> |

          <a><Link to="/lootitems/add">Add Loot Item</Link> </a> |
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
