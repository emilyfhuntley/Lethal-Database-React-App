//Citation for the following UpdateEmployee file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevEmployee = location.state.employee;

  // holds state variable for form data and its set function. Data in this state variable is sent to the backend when form is submitted
  const [formData, setFormData] = useState({
    firstName: prevEmployee.firstName || '',
    lastName: prevEmployee.lastName || '',
    rank: prevEmployee.rank || '',
    status: prevEmployee.status === 0 ? '0' : '1',
  });

  // Handler for when the input fields for firstName, lastName, rank and status are updated
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  // Checks if updated form data is same as previous form data and doesn't perform any updates if so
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

  // Handler for when the Employees form is submitted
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

        {/*Employee firstName Input field on form */}
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            onChange={handleInputChange} // Handler for when input field value changes
            required
            defaultValue={prevEmployee.firstName} // set value to firstName stored in formData state variable
          />
        </div>

        {/*Employee lastName Input field on form */}
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            onChange={handleInputChange} // Handler for when input field value changes
            required
            defaultValue={prevEmployee.lastName}  // set value to lastName stored in formData state variable
          />
        </div>

        {/*Employee rank select dropdown field on form */}
        <div>
        <label htmlFor="rank">Rank</label>
          <select name="rank" 
          value={formData.rank} // set value to rank stored in formData state variable
          onChange={handleInputChange} // Handler for when input field value changes
          required>
            <option value="">&nbsp;</option>
            <option value="Intern">Intern</option>
            <option value="Part-Timer">Part-Timer</option>
            <option value="Employee">Employee</option>
            <option value="Leader">Leader</option>
            <option value="Boss">Boss</option>
          </select>
        </div>

        {/*Employee status select dropdown field on form */}
        <div>
        <label htmlFor="status">Status</label>
        <select name="status" 
        value={formData.status} // set value to status stored in formData state variable
        onChange={handleInputChange}  // Handler for when input field value changes
        required>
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



