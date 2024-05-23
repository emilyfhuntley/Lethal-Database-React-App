//Citation for the following EmployeesTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./EmployeesTableRow";
import axios from "axios";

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
    <div>
      <h2>Employees Table</h2>
      {employees.length === 0 ? ( // if no employees found in database, display message stating data wasn't found
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No employees in Employees found.</p>
        </div>
      ) : ( // if at least one employee from database was found
        <table>
          <thead>
            {/*Create table headers for data to display on Employees page */}
            <tr>
              <th>Employee ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Rank</th>
              <th>Status</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {/*Iterate though each employee in the employees state variable and pass current iteration of employee and fetchEmployees function*/}
            {employees.map((employee) => (
              <TableRow key={employee.id} employee={employee} fetchEmployees={fetchEmployees} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EmployeesTable;
