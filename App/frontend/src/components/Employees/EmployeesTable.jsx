//Citation for the following EmployeesTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Citations for Chakra UI Configurations:
//Date: 05/28/2024
// Styling for Tables was based on documentation provided on Chakra UI's website:
// Source URL: https://v2.chakra-ui.com/docs/components/table

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./EmployeesTableRow";
import axios from "axios";
import { Box, Heading, Flex, Link as ChakraLink, Table, Thead, Tbody, Tfoot, Tr, Th, Td, TableCaption, TableContainer, Text} from "@chakra-ui/react";

const EmployeesTable = () => {
  // set state variable for loot items and its set function
  const [employees, setEmployees] = useState([]);

  // Retreive data from Employees table
  const fetchEmployees = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "employees";
      const response = await axios.get(URL);
      setEmployees(response.data);
    } catch (error) {
      alert("Error fetching employees from the server.");
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <Box p={4} maxWidth="1400px" mx="auto" textAlign="center">
    <Text>The table below displays all employees of The Company. Click the button above to add a new employee. To update or delete an employee, click the respective button in the same row as the employee.</Text>
      {employees.length === 0 ? ( // if no employees found in database, display message stating data wasn't found
          <Box as="header" py={5} px={10} textAlign="center">
            <Flex align="center" justify="center" direction="column">
          <RiCreativeCommonsZeroFill size={70} color="gray" />
          <Text bg='black' px={4} py={1} mt={5}>No employees in Employees found.</Text>
          </Flex> 
          </Box>
      ) : ( // if at least one employee from database was found
      <TableContainer>
        <Table variant='simple'>
        <Thead>
            {/*Create table headers for data to display on Employees page */}
            <Tr>
            <Th>Employee ID</Th>
            <Th>First Name</Th>
            <Th>Last Name</Th>
            <Th>Rank</Th>
            <Th>Status</Th>
            <Th>Edit</Th>
            <Th>Delete</Th>
              </Tr>
            </Thead>
            <Tbody>
            {/*Iterate though each employee in the employees state variable and pass current iteration of employee and fetchEmployees function*/}
            {employees.map((employee) => (
              <TableRow key={employee.id} employee={employee} fetchEmployees={fetchEmployees} />
            ))}
          </Tbody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default EmployeesTable;