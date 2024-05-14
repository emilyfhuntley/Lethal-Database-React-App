import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasLootItemsTableRow";
import axios from "axios";

const TripsHasLootItemsTable = () => {
  const [tripshaslootitems, setTripsHasLootItems] = useState([]);

  const fetchTripsHasLootItems = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "tripshaslootitems";
      const response = await axios.get(URL);
      setTripsHasLootItems(response.data);
    } catch (error) {
      alert("Error fetching tripshaslootitems from the server.");
      console.error("Error fetching tripshaslootitems:", error);
    }
  };

  useEffect(() => {
    fetchTripsHasLootItems();
  }, []);

  return (
    <div>
      <h2>TripsHasLootItems Table</h2>
      {tripshaslootitems.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No trips loot items in TripsHasLootItems found.</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Trip Loot Item ID</th>
              <th>Trip ID</th>
              <th>Loot Item ID</th>
              <th>Quantity</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {tripshaslootitems.map((tripshaslootitems) => (
              <TableRow key={tripshaslootitems.id} tripshaslootitems={tripshaslootitems} fetchTripsHasLootItems={fetchTripsHasLootItems} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TripsHasLootItemsTable;
