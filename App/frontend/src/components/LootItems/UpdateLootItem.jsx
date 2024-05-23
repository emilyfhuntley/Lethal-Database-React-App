//Citation for the following UpdateLootItem file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateLootItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevLootItem = location.state.lootItem;

  // holds state variable for form data and its set function. Data in this state variable is sent to the backend when form is submitted
  const [formData, setFormData] = useState({
    name: prevLootItem.name || '',
    value: prevLootItem.value || '',
    weight: prevLootItem.weight || '',
    action: prevLootItem.action || '',
  });

  // Handler for when the input fields for name, value, weight and action are updated input fields are updated
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  // Checks if updated form data is same as previous form data and doesn't perform any updates if so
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

  // Handler for when the LootItems form is submitted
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
        {/*Loot Item Name Input field on form */}
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            onChange={handleInputChange} // Handler for when input field value changes
            required
            defaultValue={prevLootItem.name} // set value to location stored in formData state variable
          />
        </div>

        {/*Value Input field on form */}
        <div>
          <label>Value</label>
          <input
            type="number"
            name="value"
            min="0"
            onChange={handleInputChange} // Handler for when input field value changes
            required
            defaultValue={prevLootItem.value} // set value to location stored in formData state variable
          />
        </div>
        <div>
          <label>Weight</label>
          <input
            type="number"
            name="weight"
            min="0"
            onChange={handleInputChange} // Handler for when input field value changes
            defaultValue={prevLootItem.weight} // set value to location stored in formData state variable
            required
          />
        </div>
        <div>
          <label>Action</label>
          <input
            type="text"
            name="action"
            onChange={handleInputChange} // Handler for when input field value changes
            defaultValue={prevLootItem.action} // set value to location stored in formData state variable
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

