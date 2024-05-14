import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EmployeesDropdown = ({ onSelect }) => {
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'employees';
      const response = await axios.get(URL);
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      alert('Error fetching employees from the server.');
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (event) => {
    const selectedEmployee = employees.find(employee => employee.employeeID === parseInt(event.target.value));
    onSelect(selectedEmployee);
  };

  return (
    <select onChange={handleChange}>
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