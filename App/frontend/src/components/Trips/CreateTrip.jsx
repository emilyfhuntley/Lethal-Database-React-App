// map index usage  - https://stackoverflow.com/questions/38364400/index-inside-map-function
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MoonsDropdown from '../Dropdowns/moonsDropdown/';
import EmployeesDropdown from '../Dropdowns/employeesDropdown/';
import LootItemsDropdown from '../Dropdowns/lootItemsDropdown/';
import MonstersDropdown from '../Dropdowns/monstersDropdown/';

function CreateTrip() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    quotaMet: "",
    weather: "clear",
    moonID: "",
    employeeID: "",
    lootItems: [], // Array to hold selected loot items with quantities
    monsters: [] // Array to hold monsters and status
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newTrip = {
      date: formData.date,
      quotaMet: formData.quotaMet,
      weather: formData.weather,
      moonID: formData.moonID,
      employeeID: formData.employeeID,
      lootItems: formData.lootItems,
      monsters: formData.monsters
    };

    console.log("Submitting new trip:", newTrip);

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
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      date: "",
      quotaMet: "",
      weather: "clear",
      moonID: "",
      employeeID: "",
      lootItems: [],
      monsters: []
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handler for selecting a moon from the dropdown list. Adds the selected moonID to the formData to be passed to backend.
  const handleMoonSelect = (selectedMoon) => {
    setFormData((prevData) => ({
      ...prevData,
      moonID: selectedMoon ? selectedMoon.moonID : "" // if a moon has been selected, set moonID for FormData state
    }));
  };

  // Handler for selecting an employee from the dropdown list. Adds the selected employeeID to the formData to be passed to backend.
  const handleEmployeeSelect = (selectedEmployee) => {
    setFormData((prevData) => ({
      ...prevData,
      employeeID: selectedEmployee ? selectedEmployee.employeeID : null // if an employee has been selected, set employeeID for FormData state
    }));
  };

  // Handler for selecting loot items to add to a trip.  Adds loot item and quantity to be passed to backend.
  const handleLootItemsSelect = (selectedLootItem, isChecked, quantity) => {
    setFormData((prevData) => {
      // Find the index of the selected loot item in the current lootItems array 
      const existingItemIndex = prevData.lootItems.findIndex(item => item.lootItemID === selectedLootItem.lootItemID);

      // Initialize lootItems array
      let lootItems;

      // Check if the checkbox for a loot item was selected
      if (isChecked) {
        // If the lootItem is already in the array (findIndex did not return -1), update its quantity
        if (existingItemIndex !== -1) {
      // Iterate through each lootItem in prevData.lootItems and create a new lootItems array. For each loot item, check if list index matches existingItemIndex.  
      // If a match is found, create a copy of the loot item and add the quantity attribute to it. Otherwise, leave item the same with no modifications.
          lootItems = prevData.lootItems.map((item, index) => 
            index === existingItemIndex ? { ...item, quantity } : item
          );
        } 
        // if the lootItem is not already in the lootItems array, add additional lootItem object to array and pass lootItemID and quantity to it
        else {
          lootItems = [...prevData.lootItems, { lootItemID: selectedLootItem.lootItemID, quantity }];
        }
      } 
      // If checkbox not selected for a lootItem, remove it form lootItems list.
      else {
        lootItems = prevData.lootItems.filter(item => item.lootItemID !== selectedLootItem.lootItemID);
      }

      // Return updated state
      return { ...prevData, lootItems };
    });
  };

  // Handler for selecting monsters to add to a trip.  Adds monsters and killed status to be passed to backend.
  const handleMonstersSelect = (selectedMonster, isChecked, killed) => {
    setFormData((prevData) => {
      // Find the index of the selected monster in the current monsters array 
      const existingMonsterIndex = prevData.monsters.findIndex(monster => monster.monsterID === selectedMonster.monsterID);
      let monsters;
  
      // Check if the checkbox for a monster was selected
      if (isChecked) {
        // If the monster is already in the array (findIndex did not return -1), update its killed status
        if (existingMonsterIndex !== -1) {
          // Iterate through each monster in prevData.monsters and create a new monsters array. For each monster, check if array index matches existingItemIndex.  
          // If a match is found, create a copy of the monster and add the kiled status attribute to it. Otherwise, leave item the same with no modifications.
          monsters = prevData.monsters.map((monster, index) => 
            index === existingMonsterIndex ? { ...monster, killed } : monster
          );
        } 
        // if the monster is not already in the monsters array, add additional monster object to array and pass mosterID and killed status to it
        else {
          monsters = [...prevData.monsters, { monsterID: selectedMonster.monsterID, killed }];
        }
        // If checkbox not selected for a monster, remove it form monsters list.
      } else {
        monsters = prevData.monsters.filter(monster => monster.monsterID !== selectedMonster.monsterID);
      }
      // Return updated state
      return { ...prevData, monsters };
    });
  };
  

  return (
    <>
      <h2>Create Trip</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleInputChange}
          required
        />
        <label htmlFor="quotaMet">Quota Met</label>
        <select name="quotaMet" value={formData.quotaMet} onChange={handleInputChange} required>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>

        <label htmlFor="weather">Weather</label>
        <select name="weather" 
          value={formData.weather} 
          onChange={handleInputChange}
          required>
          <option selected value="clear">clear</option>
          <option value="rainy">rainy</option>
          <option value="stormy">stormy</option>
          <option value="foggy">foggy</option>
          <option value="flooded">flooded</option>
          <option value="eclipsed">eclipsed</option>
        </select>

        <label htmlFor="moonID">Moon</label>
        <MoonsDropdown onSelect={handleMoonSelect} />

        <label htmlFor="employeeID">Employee</label>
        <EmployeesDropdown onSelect={handleEmployeeSelect} />

        <label htmlFor="lootItems">Loot Items</label>
        <LootItemsDropdown onSelect={handleLootItemsSelect} />

        <label htmlFor="monsters">Monsters</label>
        <MonstersDropdown onSelect={handleMonstersSelect} />
        
        <button type="submit">Create Trip</button>
      </form>
    </>
  );
}

export default CreateTrip;