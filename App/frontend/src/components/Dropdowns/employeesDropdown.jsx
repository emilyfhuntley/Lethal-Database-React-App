import React, { useState, useEffect } from 'react';
import axios from 'axios';

// defaultValue is the employee used by default when updating a trip
const EmployeesDropdown = ({ onSelect, defaultValue }) => {
  // declare state variable for employees and setEmployees to update state variable. Initialize as an empty array.
  const [employees, setEmployees] = useState([]);

  // declare state variable for employeeID and setSelectedEmployeeID to update state variable.
  const [selectedEmployeeID, setSelectedEmployeeID] = useState("");

  // effect hook to fetch employees, rerenders when there is a change to the defaultValue prop 
  useEffect(() => {
    fetchEmployees();
  }, [defaultValue]);

  const fetchEmployees = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'employees';
      const response = await axios.get(URL);
      setEmployees(response.data);

      // Map defaultValue (employee name) to employeeID
      if (defaultValue) {
        console.log('Default value:', defaultValue);
        const defaultEmployee = response.data.find(employee => `${employee.firstName} ${employee.lastName}` === defaultValue);
        if (defaultEmployee) {
          console.log('Default employee found:', defaultEmployee);
          setSelectedEmployeeID(defaultEmployee.employeeID);
          onSelect(defaultEmployee);
        } else {
          console.log('Default employee not found');
        }
      } else {
        console.log('No default value provided');
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
      alert('Error fetching employees from the server.');
    }
  };

  const handleChange = (event) => {
    const employeeID = event.target.value;
    console.log('Employee selected:', employeeID);
    setSelectedEmployeeID(employeeID);
    const selectedEmployee = employees.find(employee => employee.employeeID === parseInt(employeeID));
    onSelect(selectedEmployee);
  };

  return (
    <select onChange={handleChange} value={selectedEmployeeID}>
      <option value="">Select an Employee</option>
      {employees.map((employee) => (
        <option key={employee.employeeID} value={employee.employeeID}>
          {`${employee.firstName} ${employee.lastName}`}
        </option>
      ))}
    </select>
  );
};

export default EmployeesDropdown;