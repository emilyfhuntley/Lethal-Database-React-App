//Citation for the following MonstersTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Citations for Chakra UI Configurations:
//Date: 05/28/2024
// Styling for Tables was based on documentation provided on Chakra UI's website:
// Source URL: https://v2.chakra-ui.com/docs/components/table

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./MonstersTableRow";
import axios from "axios";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Text} from "@chakra-ui/react";

const MonstersTable = () => {
  // set state variable for monsters and its set function
  const [monsters, setMonsters] = useState([]);

  // Retreive data from Monsters table
  const fetchMonsters = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "monsters";
      const response = await axios.get(URL);
      setMonsters(response.data);
    } catch (error) {
      alert("Error fetching monsters from the server.");
      console.error("Error fetching monsters:", error);
    }
  };

  useEffect(() => {
    fetchMonsters();
  }, []);

  return (
    <Box p={4} maxWidth="1000px" mx="auto" textAlign="center">
      <Text>The table below displays all encountered monsters. Click the button above to add a new monster. To update or delete a monster, click the respective button in the same row as the monster.</Text>
      {monsters.length === 0 ? ( // if no monsters found in database, display message stating data wasn't found
          <Box as="header" py={5} px={10} textAlign="center">
          <Flex align="center" justify="center" direction="column">
        <RiCreativeCommonsZeroFill size={70} color="gray" />
        <Text bg='black' px={4} py={1} mt={5}>No monsters in Monsters found.</Text>
        </Flex> 
        </Box>
    ) : ( // if at least one monster from database was found
      <TableContainer>
        <Table variant='simple'>
        <Thead>
            {/*Create table headers for data to display on monsters page */}
            <Tr>
            <Th>ID</Th>
            <Th>Species</Th>
            <Th>Killable</Th>
            <Th>Location</Th>
            <Th>Hostile</Th>
            <Th>Edit</Th>
            <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
            {/*Iterate though each monster in the monster state variable and pass current iteration of monster and fetchMonsters function*/}
            {monsters.map((monster) => (
              <TableRow key={monster.id} monster={monster} fetchMonsters={fetchMonsters} />
            ))}
          </Tbody>
          </Table>
          </TableContainer>
      )}
    </Box>
  );
};

export default MonstersTable;
