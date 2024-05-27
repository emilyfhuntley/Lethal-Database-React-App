//Citation for the following TripsHasMonstersTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasMonstersTableRow";
import axios from "axios";
import { Box, Heading, Table, Thead, Tbody, Tr, Th, TableContainer } from "@chakra-ui/react";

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
      <Heading as="h2" size="md" mb={4}>TripsHasMonsters Table</Heading>
      {tripshasmonsters.length === 0 ? (
        <Box textAlign="center" py={4}>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No tripshasmonsters found.</p>
        </Box>
      ) : (
        <TableContainer>
          <Table variant='simple'>
            <Thead>
              <Tr>
                <Th>TripsHasMonsters ID</Th>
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
