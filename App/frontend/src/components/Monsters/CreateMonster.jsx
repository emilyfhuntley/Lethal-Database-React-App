import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateMonster() {
  const navigate = useNavigate();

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

  const resetFormFields = () => {
    setFormData({
      species: "",
      killable: "",
      location: "",
      hostile: "",
    });
  };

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
        <label htmlFor="species">Species</label>
        <input
          type="text"
          name="species"
          required
          defaultValue={formData.species}
          onChange={handleInputChange}
        />
        <label htmlFor="killable">Killable</label>
        <select name="killable" 
          required 
          value={formData.killable} 
          onChange={handleInputChange}>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>

        <label htmlFor="location">Location</label>
        <input
          type="text"
          name="location"
          required
          value={formData.rank}
          onChange={handleInputChange}
        />
        <label htmlFor="hostile">Hostile</label>
        <select name="hostile" 
          required
          value={formData.hostile} 
          onChange={handleInputChange}>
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
