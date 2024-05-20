import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateMonster = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevMonster = location.state.monster;

  const [formData, setFormData] = useState({
    species: prevMonster.species || '',
    killable: prevMonster.killable || '',
    location: prevMonster.location || '',
    hostile: prevMonster.hostile === 0 ? '0' : '1',
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevMonster
    if (JSON.stringify(formData) === JSON.stringify({
      species: prevMonster.species || '',
      killable: prevMonster.killable || '',
      location: prevMonster.location || '',
      hostile: prevMonster.hostile || '',
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevMonster
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "monsters/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating monster");
        } else {
          alert(response.data.message);
          // Redirect to monsters page
          navigate("/monsters");
        }
      } catch (err) {
        console.log("Error updating monster:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Monster</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Species</label>
          <input
            type="text"
            name="species"
            onChange={handleInputChange}
            required
            defaultValue={prevMonster.species}
          />
        </div>
        <div>
        <label htmlFor="killable">Killable</label>
          <select name="killable" value={formData.killable} onChange={handleInputChange} required>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
          </select>
        </div>
        <div>
          <label>Location</label>
          <input
            type="text"
            name="location"
            onChange={handleInputChange}
            defaultValue={prevMonster.location}
            requiredgit add
          />
        </div>
        <div>
        <label htmlFor="hostile">Hostile</label>
        <select name="hostile" value={formData.hostile} onChange={handleInputChange} required>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>
        </div>

        <button type="button" onClick={() => navigate("/monsters")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateMonster;

