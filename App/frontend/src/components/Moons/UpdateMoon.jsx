//Citation for the following UpdateMoon file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateMoon = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevMoon = location.state.moon;

  // holds state variable for form data and its set function. Data in this state variable is sent to the backend when form is submitted
  const [formData, setFormData] = useState({
    name: prevMoon.name || '',
    visitCost: prevMoon.visitCost || '',
    riskLevel: prevMoon.riskLevel || ''
  });

  // Handler for when the input fields for name, visit cost and risk level are updated
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  // Checks if updated form data is same as previous form data and doesn't perform any updates if so
  function isUpdate(){
    // Check if formData is equal to prevMoon
    if (JSON.stringify(formData) === JSON.stringify({
      name: prevMoon.name || '',
      visitCost: prevMoon.visitCost || '',
      riskLevel: prevMoon.riskLevel || ''
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  // Handler for when the moons form is submitted
  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevMoon
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "moons/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating moon");
        } else {
          alert(response.data.message);
          // Redirect to moons page
          navigate("/moons");
        }
      } catch (err) {
        console.log("Error updating moon:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Moon</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            onChange={handleInputChange}
            required
            defaultValue={prevMoon.name}
          />
        </div>
        <div>
          <label>Visit Cost</label>
          <input
            type="number"
            name="visitCost"
            min="0"
            onChange={handleInputChange}
            required
            defaultValue={prevMoon.visitCost}
          />
        </div>
        <div>
          <label>Risk Level</label>
          <select
            type="text"
            name="riskLevel"
            onChange={handleInputChange}
            defaultValue={prevMoon.riskLevel}
            required
          >
            <option value="">&nbsp;</option>
            <option value="D">D</option>
            <option value="C">C</option>
            <option value="B">B</option>
            <option value="A">A</option>
            <option value="S+">S+</option>
            <option value="S++">S++</option>
          </select>
        </div>
        <button type="button" onClick={() => navigate("/moons")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateMoon;

