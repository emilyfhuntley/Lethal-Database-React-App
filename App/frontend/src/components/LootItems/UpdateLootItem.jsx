import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateLootItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevLootItem = location.state.lootItem;

  const [formData, setFormData] = useState({
    name: prevLootItem.name || '',
    value: prevLootItem.value || '',
    weight: prevLootItem.weight || '',
    action: prevLootItem.action || '',
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevLootItem
    if (JSON.stringify(formData) === JSON.stringify({
      name: prevLootItem.name || '',
      value: prevLootItem.value || '',
      weight: prevLootItem.weight || '',
      action: prevLootItem.action || '',
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevLootItem
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "lootitems/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating loot item");
        } else {
          alert(response.data.message);
          // Redirect to loot items page
          navigate("/lootitems");
        }
      } catch (err) {
        console.log("Error updating loot item:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Loot Item</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            onChange={handleInputChange}
            required
            defaultValue={prevLootItem.name}
          />
        </div>
        <div>
          <label>Value</label>
          <input
            type="number"
            name="value"
            min="0"
            onChange={handleInputChange}
            required
            defaultValue={prevLootItem.value}
          />
        </div>
        <div>
          <label>Weight</label>
          <input
            type="number"
            name="weight"
            min="0"
            onChange={handleInputChange}
            defaultValue={prevLootItem.weight}
            required
          />
        </div>
        <div>
          <label>Action</label>
          <input
            type="text"
            name="action"
            onChange={handleInputChange}
            defaultValue={prevLootItem.action}
          />
        </div>
        <button type="button" onClick={() => navigate("/lootitems")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateLootItem;

