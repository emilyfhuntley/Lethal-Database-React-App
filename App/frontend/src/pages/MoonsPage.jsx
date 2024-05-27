//Citation for the following MoonsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateMoon from "../components/Moons/CreateMoon";
import MoonsTable from "../components/Moons/MoonsTable";
import UpdateMoon from "../components/Moons/UpdateMoon";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer,} from "@chakra-ui/react";

function MoonsPage() {
  return (
    <Box p={4}>
      <Heading as="h1" size="lg" mb={4}>Moons Page</Heading>
      <Flex as="nav" justify="center" mb={4}>
      <ChakraLink as={Link} to="/moons" mr={2}>
      Moons Table
        </ChakraLink>
          <ChakraLink as={Link} to="/moons/add" mr={2}>
          Add Moons
        </ChakraLink>
      </Flex>
      <Routes>
        <Route path="/" element={<MoonsTable />} />
        <Route path="/add" element={<CreateMoon />} />
        <Route path="/edit/:id" element={<UpdateMoon />} />
      </Routes>
      </Box>
  );
}

export default MoonsPage;
