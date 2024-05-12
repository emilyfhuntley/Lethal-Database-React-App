import { Routes, Route, Link } from "react-router-dom";
import CreateEmployee from "../components/Employees/CreateEmployee";
import EmployeesTable from "../components/Employees/EmployeesTable";
import UpdateEmployee from "../components/Employees/UpdateEmployee";

function EmployeesPage() {
  return (
    <div>
      <h1>Employees Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/employees">Employees Table</Link>
          </li>
          <li>
            <Link to="/employees/add">Add Employees</Link>
          </li>
        </ul>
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
