//Citation for the following LootItemsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./LootItemsTableRow";
import axios from "axios";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Text} from "@chakra-ui/react";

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
    <Box p={4} maxWidth="1000px" mx="auto" textAlign="center">
      <Text>The table below displays all types of loot items discovered. Click the button above to add a new loot item. To update or delete loot item, click the respective button in the same row as the loot item.</Text>
      {lootItems.length === 0 ? ( // if no loot items found in database, display message stating data wasn't found
           <Box as="header" py={5} px={10} textAlign="center">
           <Flex align="center" justify="center" direction="column">
         <RiCreativeCommonsZeroFill size={70} color="gray" />
         <Text bg='black' px={4} py={1} mt={5}>No loot items in LootItems found.</Text>
         </Flex> 
         </Box>
     )  : ( // if at least one loot item from database was found
      <TableContainer>
        <Table variant='simple'>
        <Thead>
            {/*Create table headers for data to display on LootItems page */}
            <Tr>
            <Th>ID</Th>
            <Th>Name</Th>
            <Th>Value</Th>
            <Th>Weight (lbs)</Th>
            <Th>Action</Th>
            <Th>Edit</Th>
            <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
            {/*Iterate though each item in the lootItems state variable and pass current iteration of lootItem and fetchLootItems function*/}
            {lootItems.map((lootItem) => (
              <TableRow key={lootItem.id} lootItem={lootItem} fetchLootItems={fetchLootItems} />
            ))}
          </Tbody>
          </Table>
          </TableContainer>
      )}
    </Box>
  );
};

export default LootItemsTable;
