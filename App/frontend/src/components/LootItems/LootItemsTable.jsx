//Citation for the following LootItemsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./LootItemsTableRow";
import axios from "axios";

const LootItemsTable = () => {
  // set state variable for loot items and its set function
  const [lootItems, setLootItems] = useState([]);

  // Retreive data from LootItems table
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
      {lootItems.length === 0 ? ( // if no loot items found in database, display message stating data wasn't found
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No loot items in LootItems found.</p>
        </div>
      ) : ( // if at least one loot item from database was found
        <table>
          <thead>
            {/*Create table headers for data to display on LootItems page */}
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
            {/*Iterate though each item in the lootItems state variable and pass current iteration of lootItem and fetchLootItems function*/}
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
