//Citation for the following CreateLootItem file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateLootItem() {
  const navigate = useNavigate();

  // formData state variable that holds data to send to backend when form is submitted
  const [formData, setFormData] = useState({
    name: "",
    value: "",
    weight: "",
    action: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new loot item object from the formData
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

  // reset form state variable when form is reset
  const resetFormFields = () => {
    setFormData({
      name: "",
      value: "",
      weight: "",
      action: "",
    });
  };

  // Handler for when the input fields for name, value, weight and action are updated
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

        {/*Loot Item Name Input field on form */}
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          required
          defaultValue={formData.name} // set value to location stored in formData state variable
          onChange={handleInputChange} // Handler for when input field value changes
        />

        {/*Value Input field on form */}
        <label htmlFor="value">Value</label>
        <input
          type="number"
          name="value"
          min="0"
          required
          defaultValue={formData.value} // set value to location stored in formData state variable
          onChange={handleInputChange} // Handler for when input field value changes
        />

        {/* Weight Input field on form */}
        <label htmlFor="weight">Weight</label>
        <input
          type="number"
          name="weight"
          min="0"
          required
          value={formData.weight} // set value to location stored in formData state variable
          onChange={handleInputChange} // Handler for when input field value changes
        />

        {/* Action Input field on form */}
        <label htmlFor="action">Action</label>
        <input 
          type="text" 
          name="action" 
          value={formData.action}  // set value to location stored in formData state variable
          onChange={handleInputChange} /> {/* Handler for when input field value changes */}
        <button type="submit">Create Loot Item</button>
      </form>
    </>
  );
}

export default CreateLootItem;
