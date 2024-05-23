//Citation for the following CreateMonster file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateMonster() {
  const navigate = useNavigate();

  // formData state variable that holds data to send to backend when form is submitted
  const [formData, setFormData] = useState({
    species: "",
    killable: "",
    location: "",
    hostile: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new monster object from the formData
    const newMonster = {
      species: formData.species,
      killable: formData.killable,
      location: formData.location,
      hostile: formData.hostile,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "monsters";
      const response = await axios.post(URL, newMonster);
      if (response.status === 201) {
        navigate("/monsters");
        alert("Successfully created monster");
      } else {
        alert("Error creating monster");
      }
    } catch (error) {
      alert("Error creating monster");
      console.error("Error creating monster:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  // reset form state variable when form is reset
  const resetFormFields = () => {
    setFormData({
      species: "",
      killable: "",
      location: "",
      hostile: "",
    });
  };

  // Handler for when the input fields for species, killable, location and hostile attributes are updated
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <>
      <h2>Create Monster</h2>
      <form onSubmit={handleSubmit}>
        {/*Monster Species Input field on form */}
        <label htmlFor="species">Species</label>
        <input
          type="text"
          name="species"
          required
          defaultValue={formData.species} // set value to species stored in formData state variable
          onChange={handleInputChange} // Handler for when input field value changes
        />
        {/*Killable dropdown field on form */}
        <label htmlFor="killable">Killable</label>
        <select name="killable" 
          required 
          value={formData.killable} // set value to killable stored in formData state variable
          onChange={handleInputChange}> {/* Handler for when select field value changes */}
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>
        {/*Monster location Input field on form */}
        <label htmlFor="location">Location</label>
        <input
          type="text"
          name="location"
          required
          value={formData.location} // set value to location stored in formData state variable
          onChange={handleInputChange}// Handler for when input field value changes
        />
        {/*Hostile dropdown field on form */}
        <label htmlFor="hostile">Hostile</label>
        <select name="hostile" 
          required
          value={formData.hostile} // set value to hostile stored in formData state variable
          onChange={handleInputChange}> {/* Handler for when select field value changes */}
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>
        <button type="submit">Create Monster</button>
      </form>
    </>
  );
}

export default CreateMonster;
