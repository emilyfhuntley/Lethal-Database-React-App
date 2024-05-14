import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LootItemsDropdown = ({ onSelect }) => {
  const [lootItems, setLootItems] = useState([]);

  const fetchLootItems = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'lootitems';
      const response = await axios.get(URL);
      setLootItems(response.data);
    } catch (error) {
      console.error('Error fetching lootItems:', error);
      alert('Error fetching lootItems from the server.');
    }
  };

  useEffect(() => {
    fetchLootItems();
  }, []);

  const handleChange = (event, lootItem) => {
    const isChecked = event.target.checked;
    const quantityInput = event.target.nextElementSibling;
    const quantity = parseInt(quantityInput.value) || 1;

    onSelect(lootItem, isChecked, quantity); // Ensure lootItemID is passed
  };

  const handleQuantityChange = (event, lootItem) => {
    const quantity = parseInt(event.target.value) || 1;
    const isChecked = event.target.previousElementSibling.checked;

    onSelect(lootItem, isChecked, quantity); // Ensure lootItemID is passed
  };

  return (
    <div>
      <h4>Select Loot Items</h4>
      {lootItems.map((lootItem) => (
        <div key={lootItem.lootItemID}>
          <input
            type="checkbox"
            value={lootItem.lootItemID}
            onChange={(event) => handleChange(event, lootItem)}
          />
          {lootItem.name}
          <input
            type="number"
            min="1"
            defaultValue="1"
            onChange={(event) => handleQuantityChange(event, lootItem)}
          />
        </div>
      ))}
    </div>
  );
};

export default LootItemsDropdown;
