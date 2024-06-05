//Citation for the following TripsHasMonstersTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Citations for Chakra UI Configurations:
//Date: 05/28/2024
// Styling for Tables was based on documentation provided on Chakra UI's website:
// Source URL: https://v2.chakra-ui.com/docs/components/table

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasMonstersTableRow";
import axios from "axios";
import { Box, Heading, Flex, Table, Thead, Tbody, Tr, Th, TableContainer, Text } from "@chakra-ui/react";

const TripsHasMonstersTable = () => {
  const [tripshasmonsters, setTripsHasMonsters] = useState([]);

  const fetchTripsHasMonsters = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "tripshasmonsters/";
      const response = await axios.get(URL);
      setTripsHasMonsters(response.data);

      // Log the response data
      console.log("API Response:", response.data);

    } catch (error) {
      alert("Error fetching tripshasmonsters from the server.");
      console.error("Error fetching tripshasmonsters:", error);
    }
  };

  useEffect(() => {
    fetchTripsHasMonsters();
  }, []);

  return (
    <Box p={4}>
      <Text>The table below displays all interactions with monsters on recorded trips. To create, update, or delete a monster interaction for a trip, please use the update button on the trips page.</Text>
      {tripshasmonsters.length === 0 ? (
          <Box as="header" py={5} px={10} textAlign="center">
          <Flex align="center" justify="center" direction="column">
        <RiCreativeCommonsZeroFill size={70} color="gray" />
        <Text bg='black' px={4} py={1} mt={5}>No entries in TripsHasMonsters found.</Text>
        </Flex> 
        </Box>
    ) : (
        <TableContainer>
          <Table variant='simple'>
            <Thead>
              <Tr>
                <Th>Trip Monster ID</Th>
                <Th>Trip Details</Th>
                <Th>Monster Species</Th>
                <Th>Killed</Th>
                {/*<Th>Edit</Th>
                <Th>Delete</Th>*/}
              </Tr>
            </Thead>
            <Tbody>
              {tripshasmonsters.map((tripshasmonsters) => (
                <TableRow 
                  key={tripshasmonsters.tripMonsterID}
                  tripshasmonsters={tripshasmonsters} 
                  fetchTripsHasMonsters={fetchTripsHasMonsters} 
                />
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default TripsHasMonstersTable;
