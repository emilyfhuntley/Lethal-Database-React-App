import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LootItemsDropdown = ({ onSelect, defaultValue }) => {
  // // declare state variable for lootItems and setLootItems to update state variable. Initialize as an empty array.
  const [lootItems, setLootItems] = useState([]);

  const fetchLootItems = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'lootitems';
      const response = await axios.get(URL);
      console.log(response.data);
      if (defaultValue) {
      const lootItemsWithChecked = response.data.map(item => {
        const defaultItem = defaultValue.find(lootItem => lootItem.name === item.name);
        return { 
          ...item, 
          checked: !!defaultItem, 
        };
      });
      console.log('lootItemsWithChecked:', lootItemsWithChecked);
      setLootItems(lootItemsWithChecked);
    }
    else {
      // Initialize each loot item with a checked property using map to add checked attribute
      const lootItemsWithChecked = response.data.map(item => ({ ...item, checked: false }));
      console.log('lootItemsWithChecked:', lootItemsWithChecked);
      setLootItems(lootItemsWithChecked);
    }
    } catch (error) {
      console.error('Error fetching lootItems:', error);
      alert('Error fetching lootItems from the server.');
    }
  };

  // effect hook to fetch lootItems with additional attribute for checked
  useEffect(() => {
    fetchLootItems();
  }, []);

  // event handler for selecting a lootItem checkbox to update state of checkbox if checked or not
  const handleChange = (event, lootItem) => {
    // store boolean value of the current state of the checkbox - true = checkbox checked, false = checkbox not checked
    const isChecked = event.target.checked;
    // iterate through each lootItem in state and create a new lootItem object if lootItemID matches the lootItem checkbox selected
    // and update the checked property created previously. A ternary operator is used to only update the checkbox status for the selected
    // lootItemID/checkbox only.
    const updatedLootItems = lootItems.map(item =>
      item.lootItemID === lootItem.lootItemID ? { ...item, checked: isChecked } : item
    );
    // update lootItem state to include lootItem that was checked by the user
    console.log('updatedLootItemsHandleChange:',updatedLootItems);
    setLootItems(updatedLootItems);

    // Ternary operator used to set the initial value of quantity. If the lootItem is checked, default quantity to 1. If not checked, it will default to 0.
    const quantity = isChecked ? 1 : 0; 

    //console.log(updatedLootItems);
    //console.log(selectedLootItems);

    //for (const item in updatedLootItems) {
      //console.log('item:', item.value);
    //}

    console.log(defaultValue);
    // call the onSelect callback with the lootItem, isChecked state, and current quantity
    onSelect(lootItem, isChecked, quantity);
  };

    // event handler for entering the quantity value after a lootItem is selected
  const handleQuantityChange = (event, lootItem) => {
    // reads numeric value entered by user for quantity input field and assigns to quantity variable
    const quantity = parseInt(event.target.value) || 1;
    // iterate through each lootItem in state and create a new lootItem object as done in the previous handler. Updates
    // the quantity status for the selected lootItem. A ternary operator is used to only update the quantity status for the selected
    // lootItemID/checkbox only.
    const updatedLootItems = lootItems.map(item =>
      item.lootItemID === lootItem.lootItemID ? { ...item, quantity } : item
    );
    // update lootItem state to include quantity of lootItem that was entered by the user
    setLootItems(updatedLootItems);

    // passes status of lootItem checkbox to checked to onSelect callback function below
    const isChecked = lootItem.checked;

    console.log('finalLootItem:', lootItem);
    // call the onSelect callback with the lootItem, isChecked state, and new quantity value
    onSelect(lootItem, isChecked, quantity);
  };

  return (
    <div>
      <h4>Select Loot Items</h4>
      {/*Iterate through each lootItem and display a checkbox for each lootItem for user to select */} 
      {lootItems.map((lootItem) => (
        <div key={lootItem.lootItemID}>
          <input
            type="checkbox"
            value={lootItem.lootItemID}
            checked={lootItem.checked}
            onChange={(event) => handleChange(event, lootItem)}
          />
          {/*Display quantity input field only when the associated lootItem has been selected.  */} 
          {lootItem.name}
          {lootItem.checked && (
            <label>
              , Quantity:
              <input
                type="number"
                min="1"
                defaultValue="1"
                onChange={(event) => handleQuantityChange(event, lootItem)}
              />
            </label>
          )}
        </div>
      ))}
    </div>
  );
};

export default LootItemsDropdown;