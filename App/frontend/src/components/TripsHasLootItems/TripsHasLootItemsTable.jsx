//Citation for the following TripsHasLootItemsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasLootItemsTableRow";
import axios from "axios";
import { Box, Flex, Heading, Table, Thead, Tbody, Tr, Th, TableContainer, Text } from "@chakra-ui/react";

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
    <Box p={4}>
      <Text>The table below displays all loot collected on recorded trips. To create, update, or delete a piece of collected loot, please use the update button on the trips page.</Text>
      {tripshaslootitems.length === 0 ? (
        <Box as="header" py={5} px={10} textAlign="center">
        <Flex align="center" justify="center" direction="column">
        <RiCreativeCommonsZeroFill size={70} color="gray" />
        <Text bg='black' px={4} py={1} mt={5}>No items in TripsHasLootItems found.</Text>
        </Flex> 
        </Box>
    ) : (
        <TableContainer>
          <Table variant='simple'>
            <Thead>
              <Tr>
              <Th>Trip Loot Item ID</Th>
              <Th>Trip Details</Th>
              <Th>Loot Name</Th>
              <Th>Quantity</Th>
              {/* <th>Edit</th>
              <th>Delete</th> */}
              </Tr>
            </Thead>
            <Tbody>
            {tripshaslootitems.map((tripshaslootitems) => (
              <TableRow key={tripshaslootitems.id} tripshaslootitems={tripshaslootitems} fetchTripsHasLootItems={fetchTripsHasLootItems} />
            ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}
     </Box>
  );
};

export default TripsHasLootItemsTable;
