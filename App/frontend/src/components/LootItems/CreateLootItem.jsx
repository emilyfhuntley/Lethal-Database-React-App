import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateLootItem() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    value: "",
    weight: "",
    action: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new employee object from the formData
    const newLootItem = {
      name: formData.name,
      value: formData.value,
      weight: formData.weight,
      action: formData.action,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "lootitems";
      const response = await axios.post(URL, newLootItem);
      if (response.status === 201) {
        navigate("/lootitems");
        alert("Successfully created loot item");
      } else {
        alert("Error creating loot item");
      }
    } catch (error) {
      alert("Error creating loot item");
      console.error("Error creating loot item:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      name: "",
      value: "",
      weight: "",
      action: "",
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
      <h2>Create Loot Item</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          required
          defaultValue={formData.name}
          onChange={handleInputChange}
        />
        <label htmlFor="value">Value</label>
        <input
          type="number"
          name="value"
          min="0"
          required
          defaultValue={formData.value}
          onChange={handleInputChange}
        />
        <label htmlFor="weight">Weight</label>
        <input
          type="number"
          name="weight"
          min="0"
          required
          value={formData.weight}
          onChange={handleInputChange}
        />
        <label htmlFor="action">Action</label>
        <input 
          type="text" 
          name="action" 
          value={formData.action} 
          onChange={handleInputChange} />
        <button type="submit">Create Loot Item</button>
      </form>
    </>
  );
}

export default CreateLootItem;
