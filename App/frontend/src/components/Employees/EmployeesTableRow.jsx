import axios from "axios";
import { BsTrash } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

/* eslint-disable react/prop-types */
const TableRow = ({ employee, fetchEmployees }) => {
  // Hook that allows us to navigate programmatically
  const navigate = useNavigate();
  // Redirect to edit person page
  const handleEdit = () => {
    // We can access the id (and query the person) with useParams() in the UpdateEmployee component
    navigate("/employees/edit/" + employee.employeeID, { state: { employee } });
    
  };

  const deleteRow = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "employees/" + employee.employeeID;
      const response = await axios.delete(URL);
      // Ensure that the person was deleted successfully
      if (response.status === 204) {
        alert("Employee deleted successfully");
      }
    } catch (err) {
      alert(err.response.data.error || "Error deleting employee");
      console.log(err);
    }
    fetchEmployees();
  };

  const statusMapping = {
    0: "Dead",
    1: "Alive"
  };
  
  return (
    <tr key={employee.employeeID}>
      <td>{employee.employeeID}</td>
      <td>{employee.firstName}</td>
      <td>{employee.lastName}</td>
      <td>{employee.rank}</td>
      <td>{statusMapping[employee.status]}</td>
      <td>
        <BiEditAlt onClick={handleEdit} size={25} style={{ cursor: "pointer" }} />
      </td>
      <td>
        <BsTrash onClick={deleteRow} size={25} style={{ cursor: "pointer" }} />
      </td>
    </tr>
  );
};

export default TableRow;
