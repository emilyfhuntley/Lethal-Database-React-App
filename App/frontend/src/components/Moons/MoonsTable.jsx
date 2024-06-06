//Citation for the following MoonsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Citations for Chakra UI Configurations:
//Date: 05/28/2024
// Styling for Tables was based on documentation provided on Chakra UI's website:
// Source URL: https://v2.chakra-ui.com/docs/components/table

// Citations for Chakra UI Configurations:
//Date: 05/28/2024
// Styling for Buttons was based on documentation provided on Chakra UI's website:
// Source URL: https://v2.chakra-ui.com/docs/components/button/usage

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./MoonsTableRow";
import axios from "axios";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Text} from "@chakra-ui/react";

const MoonsTable = () => {
  // set state variable for moons and its set function
  const [moons, setMoons] = useState([]);

  // Retreive data from Moons table
  const fetchMoons = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "moons";
      const response = await axios.get(URL);
      setMoons(response.data);
    } catch (error) {
      alert("Error fetching moons from the server.");
      console.error("Error fetching moons:", error);
    }
  };

  useEffect(() => {
    fetchMoons();
  }, []);

  return (
    <Box p={4} maxWidth="1000px" mx="auto" textAlign="center">
      <Text>The table below displays all known moons. Click the button above to add a new moon. To update or delete amoon, click the respective button in the same row as the moon. Please note, a moon associated with a trip cannot be deleted!</Text>
      {moons.length === 0 ? ( // if no moons found in database, display message stating data wasn't found
          <Box as="header" py={5} px={10} textAlign="center">
          <Flex align="center" justify="center" direction="column">
        <RiCreativeCommonsZeroFill size={70} color="gray" />
        <Text bg='black' px={4} py={1} mt={5}>No moons in Moons found.</Text>
        </Flex> 
        </Box>
    ) : ( // if at least one moon from database was found
      <TableContainer>
        <Table variant='simple'>
        <Thead>
            {/*Create table headers for data to display on moons page */}
            <Tr>
            <Th>ID</Th>
            <Th>Name</Th>
            <Th>Visit Cost</Th>
            <Th>Risk Level</Th>
            <Th>Edit</Th>
            <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
            {/*Iterate though each moon in the moons state variable and pass current iteration of moon and fetchMoons function*/}
            {moons.map((moon) => (
              <TableRow key={moon.id} moon={moon} fetchMoons={fetchMoons} />
            ))}
          </Tbody>
          </Table>
          </TableContainer>
      )}
    </Box>
  );
};

export default MoonsTable;
