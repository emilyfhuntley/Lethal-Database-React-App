//Citation for the following CreateEmployee file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateEmployee() {
  const navigate = useNavigate();

  // formData state variable that holds data to send to backend when form is submitted
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    rank: "",
    status: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new employee object from the formData
    const newEmployee = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      rank: formData.rank,
      status: formData.status,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "employees";
      const response = await axios.post(URL, newEmployee);
      if (response.status === 201) {
        navigate("/employees");
        alert("Successfully created employee");
      } else {
        alert("Error creating employee");
      }
    } catch (error) {
      alert("Error creating employee");
      console.error("Error creating employee:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  // reset form state variable when form is reset
  const resetFormFields = () => {
    setFormData({
      firstName: "",
      lastName: "",
      rank: "",
      status: "",
    });
  };

  // Handler for when the input fields for firstName, lastName, rank and status are updated
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <>
      <h2>Create Employee</h2>
      <form onSubmit={handleSubmit}>
        {/*Employee firstName Input field on form */}
        <label htmlFor="firstName">First Name</label>
        <input
          type="text"
          name="firstName"
          required
          defaultValue={formData.firstName}
          onChange={handleInputChange}
        />

        {/*Employee lastName Input field on form */}
        <label htmlFor="lastName">Last Name</label>
        <input
          type="text"
          name="lastName"
          required
          defaultValue={formData.lastName}
          onChange={handleInputChange}
        />

        {/*Employee rank select dropdown field on form */}
        <label htmlFor="rank">Rank</label>
        <select name="rank" required value={formData.rank} onChange={handleInputChange}>
          <option value="">&nbsp;</option>
          <option value="Intern">Intern</option>
          <option value="Part-Timer">Part-Timer</option>
          <option value="Employee">Employee</option>
          <option value="Leader">Leader</option>
          <option value="Boss">Boss</option>
        </select>

        {/*Employee status select dropdown field on form */}
        <label htmlFor="status">Status</label>
        <select name="status" required value={formData.status} onChange={handleInputChange}>
          <option value="">&nbsp;</option>
          <option value="0">Dead</option>
          <option value="1">Alive</option>
        </select>

        <button type="submit">Create Employee</button>
      </form>
    </>
  );
}

export default CreateEmployee;
