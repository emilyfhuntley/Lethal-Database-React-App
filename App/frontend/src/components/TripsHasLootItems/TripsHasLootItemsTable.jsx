//Citation for the following TripsHasLootItemsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasLootItemsTableRow";
import axios from "axios";

// Chakra UI Components
import { Table, Thead, Tbody, Tfoot, Tr, Th} from '@chakra-ui/react'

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
        <Table>
          <Thead>
            <Tr>
              <Th>Trip Loot Item ID</Th>
              <Th>Trip Details</Th>
              <Th>Loot Name</Th>
              <Th>Quantity</Th>
              {/* <Th>Edit</Th>
              <Th>Delete</Th> */}
            </Tr>
          </Thead>
          <Tbody>
            {tripshaslootitems.map((tripshaslootitems) => (
              <TableRow key={tripshaslootitems.id} tripshaslootitems={tripshaslootitems} fetchTripsHasLootItems={fetchTripsHasLootItems} />
            ))}
          </Tbody>
        </Table>
      )}
    </div>
  );
};

export default TripsHasLootItemsTable;
