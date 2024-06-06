//Citation for the following TripsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsTableRow";
import axios from "axios";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Text} from "@chakra-ui/react";

// import searchText as a prop for search bar
const TripsTable = ({ searchText }) => {

  const [trips, setTrips] = useState([]); // set state variable for trips and its set function

  // Retreive data from Trips table
  const fetchTrips = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "trips";
      const response = await axios.get(URL);
      setTrips(response.data);
    } catch (error) {
      alert("Error fetching trips from the server.");
      console.error("Error fetching trips:", error);
    }
  };


  useEffect(() => {
    fetchTrips();
  }, []);

  // search the trips table, employee column for text that matches the employee name. Converts employee name and search text to lower case to avoid capitalization errors. 
  const filteredTrips = trips.filter((trip) =>
    trip.employee ? trip.employee.toLowerCase().includes(searchText.toLowerCase()) : false
  );
  
  // If the user entered any search text into the search bar, this will be set to only show filtered trips. Otherwise, display trips normally if no text entered in search bar.
  const displayTrips = searchText ? filteredTrips : trips;

  return (
    <Box p={4} maxWidth="1400px" mx="auto" textAlign="center">
      <Text>The table below displays all completed trips. Click the button above to add a new trip. To update or delete a trip, click the respective button in the same row as the trip. To search for a trip by employee please use the search bar below.</Text>
      {trips.length === 0 ? (
          <Box as="header" py={5} px={10} textAlign="center">
          <Flex align="center" justify="center" direction="column">
        <RiCreativeCommonsZeroFill size={70} color="gray" />
        <Text bg='black' px={4} py={1} mt={5}>No trips in Trips found.</Text>
        </Flex> 
        </Box>
    ): (
        <TableContainer>
        <Table variant='simple' maxW='1400px' mx="auto">
        <Thead>
            {/*Create table headers for data to display on trips page */}
            <Tr>
            <Th>Trip ID</Th>
            <Th>Date</Th>
            <Th>Quota Met</Th>
            <Th>Employee</Th>
            <Th>Moon</Th>
            <Th>Weather</Th>
            <Th>Loot Found</Th>
            <Th>Monsters Seen</Th>
            <Th>Edit</Th>
            <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
            {/*Search bar handling.  */}
            {displayTrips.length === 0 ? (
              <Tr>
                <td colSpan="10">The employee searched for was not found in the Trips table.</td>
                </Tr>
            ) : (
              displayTrips.map((trip) => (
                <TableRow key={trip.id} trip={trip} fetchTrips={fetchTrips} />
              ))
            )}
          </Tbody>
          </Table>
          </TableContainer>
      )}
    </Box>
  );
};

export default TripsTable;