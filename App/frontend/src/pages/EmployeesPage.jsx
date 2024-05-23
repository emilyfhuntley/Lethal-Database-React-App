//Citation for the following EmployeesPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateEmployee from "../components/Employees/CreateEmployee";
import EmployeesTable from "../components/Employees/EmployeesTable";
import UpdateEmployee from "../components/Employees/UpdateEmployee";

function EmployeesPage() {
  return (
    <div>
      <h1>Employees Page</h1>
      <nav>
      <a><Link to="/employees">Employees Table</Link> </a> |
      <a><Link to="/employees/add">Add Employees</Link> </a> |
      </nav>
      <Routes>
        <Route path="/" element={<EmployeesTable />} />
        <Route path="/add" element={<CreateEmployee />} />
        <Route path="/edit/:id" element={<UpdateEmployee />} />
      </Routes>
    </div>
  );
}

export default EmployeesPage;
