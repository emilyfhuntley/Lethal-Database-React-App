import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";
import MoonsDropdown from '../Dropdowns/moonsDropdown/';
import EmployeesDropdown from '../Dropdowns/employeesDropdown/';
import LootItemsDropdown from '../Dropdowns/lootItemsDropdown/';
import MonstersDropdown from '../Dropdowns/monstersDropdown/';

const UpdateTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevTrip = location.state.trip;

  const quotaMetMapping = {
    "No": 0,
    "Yes": 1
  };

  const [firstName, lastName] = prevTrip.employee ? prevTrip.employee.split(' ') : ['', ''];

  const [formData, setFormData] = useState({
    date: prevTrip.date.slice(0,10) || '',
    quotaMet: quotaMetMapping[prevTrip.quotaMet] === 0 ? '0' : '1',
    weather: prevTrip.weather || 'clear',
    moon_name: prevTrip.moon_name || '',
    employee_name: `${firstName} ${lastName}` || '',
    employeeID: prevTrip.employeeID || '',
    lootItems: prevTrip.lootItems || [],
    monsters: Array.isArray(prevTrip.monsters) ? prevTrip.monsters : []
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const URL = import.meta.env.VITE_API_URL + "trips/" + id;
      const response = await axios.put(URL, formData);
      if (response.status === 200) {
        alert(response.data.message);
        navigate("/trips");
      } else {
        alert("Error updating trip");
      }
    } catch (err) {
      console.log("Error updating trip:", err);
    }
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
      employee_name: selectedEmployee ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}` : '',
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
    console.log('handleMonstersSelect called');
    console.log('Selected Monster:', selectedMonster);
    console.log('Is Checked:', isChecked);
    console.log('Killed:', killed);
    
    setFormData((prevData) => {
      console.log('monsters:', prevData.monsters)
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

      console.log('Updated Monsters:', monsters);
      return { ...prevData, monsters };
    });
  };

  return (
    <div>
      <h2>Update Trip</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Date</label>
          <input
            type="date"
            name="date"
            onChange={handleInputChange}
            value={formData.date}
          />
        </div>

        <div>
          <label htmlFor="quotaMet">Quota Met</label>
          <select name="quotaMet" value={formData.quotaMet} onChange={handleInputChange}>
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div>
          <label>Weather</label>
          <input
            type="text"
            name="weather"
            onChange={handleInputChange}
            value={formData.weather}
          />
        </div>

        <div>
          <label htmlFor="moonID">Moon</label>
          <MoonsDropdown onSelect={handleMoonSelect} defaultValue={formData.moon_name} />
        </div>

        <div>
          <label htmlFor="employeeID">Employee</label>
          <EmployeesDropdown onSelect={handleEmployeeSelect} defaultValue={formData.employee_name} />
        </div>

        <div>
        <label htmlFor="lootItems">Loot Items</label>
        <LootItemsDropdown onSelect={handleLootItemsSelect} />
        </div>

        <div>
        <label htmlFor="monsters">Monsters</label>
        <MonstersDropdown onSelect={handleMonstersSelect} />
        </div>

        <button type="button" onClick={() => navigate("/trips")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateTrip;
