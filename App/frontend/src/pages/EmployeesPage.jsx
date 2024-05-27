//Citation for the following EmployeesPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateEmployee from "../components/Employees/CreateEmployee";
import EmployeesTable from "../components/Employees/EmployeesTable";
import UpdateEmployee from "../components/Employees/UpdateEmployee";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer,} from "@chakra-ui/react";

function EmployeesPage() {
  return (
    <Box p={4}>
      <Heading as="h1" size="lg" mb={4}>Employees Page</Heading>
      <Flex as="nav" justify="center" mb={4}>
        <ChakraLink as={Link} to="/employees" mr={2}>
          Employees Table
        </ChakraLink>
        <ChakraLink as={Link} to="/employees/add" mr={2}>
          Add Employees
        </ChakraLink>
      </Flex>
      <Routes>
        <Route path="/" element={<EmployeesTable />} />
        <Route path="/add" element={<CreateEmployee />} />
        <Route path="/edit/:id" element={<UpdateEmployee />} />
      </Routes>
    </Box>
  );
}

export default EmployeesPage;
