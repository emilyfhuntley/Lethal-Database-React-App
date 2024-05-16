import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./LootItemsTableRow";
import axios from "axios";

const LootItemsTable = () => {
  const [lootItems, setLootItems] = useState([]);

  const fetchLootItems = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "lootitems";
      const response = await axios.get(URL);
      setLootItems(response.data);
    } catch (error) {
      alert("Error fetching loot items from the server.");
      console.error("Error fetching loot items:", error);
    }
  };

  useEffect(() => {
    fetchLootItems();
  }, []);

  return (
    <div>
      <h2>Loot Items Table</h2>
      {lootItems.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No loot items in LootItems found.</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Loot Item ID</th>
              <th>Name</th>
              <th>Value</th>
              <th>Weight (lbs)</th>
              <th>Action</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {lootItems.map((lootItem) => (
              <TableRow key={lootItem.id} lootItem={lootItem} fetchLootItems={fetchLootItems} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LootItemsTable;
