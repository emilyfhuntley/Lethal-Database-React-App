import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./EmployeesTableRow";
import axios from "axios";

const EmployeesTable = () => {
  const [employees, setEmployees] = useState([]);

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
      {employees.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No employees in Employees found.</p>
        </div>
      ) : (
        <table>
          <thead>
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
