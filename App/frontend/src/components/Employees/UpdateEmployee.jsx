import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevEmployee = location.state.employee;

  const [formData, setFormData] = useState({
    firstName: prevEmployee.firstName || '',
    lastName: prevEmployee.lastName || '',
    rank: prevEmployee.rank || '',
    status: prevEmployee.status === 0 ? '0' : '1',
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevEmployee
    if (JSON.stringify(formData) === JSON.stringify({
      firstName: prevEmployee.firstName || '',
      lastName: prevEmployee.lastName || '',
      rank: prevEmployee.rank || '',
      status: prevEmployee.status || '',
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevEmployee
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "employees/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating employee");
        } else {
          alert(response.data.message);
          // Redirect to employees page
          navigate("/employees");
        }
      } catch (err) {
        console.log("Error updating employee:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Employee</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            onChange={handleInputChange}
            required
            defaultValue={prevEmployee.firstName}
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            onChange={handleInputChange}
            required
            defaultValue={prevEmployee.lastName}
          />
        </div>
        <div>
        <label htmlFor="rank">Rank</label>
          <select name="rank" value={formData.rank} onChange={handleInputChange}required>
            <option value="">&nbsp;</option>
            <option value="Intern">Intern</option>
            <option value="Part-Timer">Part-Timer</option>
            <option value="Employee">Employee</option>
            <option value="Leader">Leader</option>
            <option value="Boss">Boss</option>
          </select>
        </div>
        <div>
        <label htmlFor="status">Status</label>
        <select name="status" value={formData.status} onChange={handleInputChange} required>
          <option value="">&nbsp;</option>
          <option value="0">Dead</option>
          <option value="1">Alive</option>
        </select>
        </div>
        <button type="button" onClick={() => navigate("/employees")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateEmployee;



