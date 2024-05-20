// Converting array to object https://dev.to/afewminutesofcode/how-to-convert-an-array-into-an-object-in-javascript-25a4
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

  // Split employee into firstName and lastName attributes
  const [firstName, lastName] = prevTrip.employee.split(' ');

  // Initialize lootItemsObject and monstersObject outside the if blocks
  let lootItemsObject = [];
  let monstersObject = [];
  let lootItemsStringArray = "";
  let monstersStringArray = "";

  // Convert string of loot items and quantity from trip to array of loot item and quantity combination separated
  if (prevTrip.loot_items != null) {
    const lootItemsStringArray = prevTrip.loot_items.includes(",") ? prevTrip.loot_items.split(',').map(item => item.trim()) : [prevTrip.loot_items.trim()];
    // Transform each string into an object with name and quantity properties
    // Iterate through each string in lootItemsStringArray, split loot item name and quantity from each other into separate arrays
    lootItemsObject = lootItemsStringArray.map(item => {
      const [name, quantity] = item.split(' (');
      // Convert separated arrays into object
      return { 
        lootItemID: null, // To be filled later with actual IDs
        name, 
        quantity: parseInt(quantity) // parseInt will ignore the extra ')' after the quantity integer value and convert string quantity to integer
      };
    });
  }

  // Convert string of monsters and killed status from trip to array of monsters and killed status combination separated
  console.log('prevTrip.monsters:', prevTrip.monsters);
  if (prevTrip.monsters != null) {
    const monstersStringArray = prevTrip.monsters.includes(",") ? prevTrip.monsters.split(',').map(item => item.trim()) : [prevTrip.monsters.trim()];
    // Transform each string into an object with name and quantity properties

    // Iterate through each string in lootItemsStringArray, split loot item name and quantity from each other into separate arrays
    monstersObject = monstersStringArray.map(item => {
      const [species, killed] = item.split(' (');
      // Convert separated arrays into object
      return { 
        species, 
        killed
      };
    });
  }

  const [lootItemsData, setLootItemsData] = useState([]);
  const [formData, setFormData] = useState({
    date: prevTrip.date.slice(0, 10) || '',
    quotaMet: quotaMetMapping[prevTrip.quotaMet] === 0 ? '0' : '1',
    weather: prevTrip.weather || 'clear',
    moon_name: prevTrip.moon_name || '',
    employee_name: `${firstName} ${lastName}` || '',
    employeeID: prevTrip.employeeID || '',
    lootItems: lootItemsObject || [],
    monsters: monstersObject || []
  });

  // Fetch loot items data
  useEffect(() => {
    const fetchLootItemsData = async () => {
      try {
        const URL = import.meta.env.VITE_API_URL + 'lootitems';
        const response = await axios.get(URL);
        console.log('Fetched loot items data:', response.data);
        setLootItemsData(response.data);
      } catch (error) {
        console.error('Error fetching loot items data:', error);
      }
    };

    fetchLootItemsData();
  }, []);

  // Set initial loot items and monsters once lootItemsData is fetched
  useEffect(() => {
    if (lootItemsData.length > 0) {
      // Iterate through array of created loot item objects and add lootItemID to each loot item object
      const mappedLootItemsObject = lootItemsObject.map(defaultItem => {
        const matchedItem = lootItemsData.find(item => item.name === defaultItem.name);
        console.log('Matched item:', matchedItem);
        return {
          ...defaultItem,
          lootItemID: matchedItem ? matchedItem.lootItemID : null,
        };
      });

      setFormData(prevFormData => ({
        ...prevFormData,
        lootItems: mappedLootItemsObject,
        monsters: monstersObject
      }));

      console.log('Initial formData:', formData);
    }
  }, [lootItemsData]);

  useEffect(() => {
    console.log('prevTrip:', prevTrip);
    console.log('prevTrip.loot_items:', prevTrip.loot_items);
    console.log('Updated formData:', formData);
  }, [formData]);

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
      employee_name: selectedEmployee ? `${selectedEmployee.firstName} ${selectedEmployee.lastName}` : '', // Add employee first and last name for FormData
      employeeID: selectedEmployee ? selectedEmployee.employeeID : "" // if an employee has been selected, set employeeID for FormData state
    }));
  };

  // Handler for selecting loot items to add to a trip. Adds loot item and quantity to be passed to backend.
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
          console.log('Look I ran');
        } else {
          // If the lootItem is not already in the lootItems array, add additional lootItem object to array and pass lootItemID and quantity to it
          lootItems = [...prevData.lootItems, { lootItemID: selectedLootItem.lootItemID, name: selectedLootItem.name, quantity }];
        }
      } else {
        // If checkbox not selected for a lootItem, remove it from lootItems list.
        lootItems = prevData.lootItems.filter(item => item.lootItemID !== selectedLootItem.lootItemID);
      }
  
      console.log('Finalized lootItems:', lootItems);
  
      // Return updated state
      return { ...prevData, lootItems };
    });
  };

  // Handler for selecting monsters to add to a trip. Adds monsters and killed status to be passed to backend.
  const handleMonstersSelect = (selectedMonster, isChecked, killed) => {
    setFormData((prevData) => {
      console.log('monsters:', prevData.monsters)
      const existingMonsterIndex = prevData.monsters.findIndex(monster => monster.monsterID === selectedMonster.monsterID);
      let monsters;
       // Check if the checkbox for a monster was selected
      if (isChecked) {
         // If the monster is already in the array (findIndex did not return -1), update its killed status
        if (existingMonsterIndex !== -1) {
          // Iterate through each monster in prevData.monsters and create a new monsters array. For each monster, check if array index matches existingItemIndex.  
          // If a match is found, create a copy of the monster and add the killed status attribute to it. Otherwise, leave item the same with no modifications.
          monsters = prevData.monsters.map((monster, index) => 
            index === existingMonsterIndex ? { ...monster, killed } : monster
          );
        } 
        // if the monster is not already in the monsters array, add additional monster object to array and pass monsterID and killed status to it
        else {
          monsters = [...prevData.monsters, { monsterID: selectedMonster.monsterID, killed }];
        }
      } 
      // If checkbox not selected for a monster, remove it form monsters list.
      else {
        monsters = prevData.monsters.filter(monster => monster.monsterID !== selectedMonster.monsterID);
      }

      // Return updated state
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
          <LootItemsDropdown onSelect={handleLootItemsSelect} defaultValue={formData.lootItems}/>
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
