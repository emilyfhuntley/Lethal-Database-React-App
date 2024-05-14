import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MoonsDropdown from '../Dropdowns/moonsDropdown/';
import EmployeesDropdown from '../Dropdowns/employeesDropdown/';
import LootItemsDropdown from '../Dropdowns/lootItemsDropdown/';

function CreateTrip() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    quotaMet: "",
    weather: "clear",
    moonID: "",
    employeeID: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new trip object from the formData
    const newTrip = {
      date: formData.date,
      quotaMet: formData.quotaMet,
      weather: formData.weather,
      moonID: formData.moonID,
      employeeID: formData.employeeID,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "trips";
      const response = await axios.post(URL, newTrip);
      if (response.status === 201) {
        navigate("/trips");
      } else {
        alert("Error creating trip");
      }
    } catch (error) {
      alert("Error creating trip");
      console.error("Error creating trip:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      date: "",
      quotaMet: "",
      weather: "clear",
      moonID: "",
      employeeID: ""
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleMoonSelect = (selectedMoon) => {
    setFormData((prevData) => ({
      ...prevData,
      moonID: selectedMoon ? selectedMoon.moonID : "",
    }));
  };

  const handleEmployeeSelect = (selectedEmployee) => {
    setFormData((prevData) => ({
      ...prevData,
      employeeID: selectedEmployee ? selectedEmployee.employeeID : "",
    }));
  };

  const handleLootItemsSelect = (selectedLootItem) => {
    setFormData((prevData) => ({
      ...prevData,
      lootItemID: selectedLootItem ? selectedLootItem.lootitemID : "",
    }));
  };
  
  return (
    <>
      <h2>Create Trip</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Date</label>
        <input
          type="date"
          name="date"
          defaultValue={formData.date}
          onChange={handleInputChange}
        />
        <label htmlFor="quotaMet">Quota Met</label>
        <select name="quotaMet" value={formData.quotaMet} onChange={handleInputChange}>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
          required
        </select>

        <label htmlFor="weather">Weather</label>
        <select name="weather" value={formData.weather} onChange={handleInputChange}>
          <option selected value="clear">clear</option>
          <option value="rainy">rainy</option>
          <option value="stormy">stormy</option>
          <option value="foggy">foggy</option>
          <option value="flooded ">flooded </option>
          <option value="eclipsed ">eclipsed </option>
          required
        </select>

        <label htmlFor="moonID">Moon</label>
        <MoonsDropdown onSelect={handleMoonSelect} />

        <label htmlFor="employeeID">Employee</label>
        <EmployeesDropdown onSelect={handleEmployeeSelect} />

        <label htmlFor="lootItems">lootItems</label>
        <LootItemsDropdown onSelect={handleLootItemsSelect} />
        <button type="submit">Create Trip</button>
      </form>
    </>
  );
}

export default CreateTrip;
