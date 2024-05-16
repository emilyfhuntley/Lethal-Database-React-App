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
      lootItems: formData.lootItems, // Send loot items with quantities
      monsters: formData.monsters
    };

    console.log("Submitting new trip:", newTrip); // Debugging statement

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

  const handleLootItemsSelect = (selectedLootItem, isChecked, quantity) => {
    setFormData((prevData) => {
      const existingItemIndex = prevData.lootItems.findIndex(item => item.lootItemID === selectedLootItem.lootItemID);
      let lootItems;

      if (isChecked) {
        if (existingItemIndex !== -1) {
          lootItems = prevData.lootItems.map((item, index) => 
            index === existingItemIndex ? { ...item, quantity } : item
          );
        } else {
          lootItems = [...prevData.lootItems, { lootItemID: selectedLootItem.lootItemID, quantity }];
        }
      } else {
        lootItems = prevData.lootItems.filter(item => item.lootItemID !== selectedLootItem.lootItemID);
      }

      return { ...prevData, lootItems };
    });
  };

  const handleMonstersSelect = (selectedMonster, isChecked, killed) => {
    setFormData((prevData) => {
      const existingMonsterIndex = prevData.monsters.findIndex(monster => monster.monsterID === selectedMonster.monsterID);
      let monsters;
  
      if (isChecked) {
        if (existingMonsterIndex !== -1) {
          monsters = prevData.monsters.map((monster, index) => 
            index === existingMonsterIndex ? { ...monster, killed } : monster
          );
        } else {
          monsters = [...prevData.monsters, { monsterID: selectedMonster.monsterID, killed }];
        }
      } else {
        monsters = prevData.monsters.filter(monster => monster.monsterID !== selectedMonster.monsterID);
      }
  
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
        <select name="quotaMet" value={formData.quotaMet} onChange={handleInputChange}>
          <option value="">&nbsp;</option>
          <option value="0">No</option>
          <option value="1">Yes</option>
        </select>

        <label htmlFor="weather">Weather</label>
        <select name="weather" 
          value={formData.weather} 
          onChange={handleInputChange}>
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
