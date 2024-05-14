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

  const handleChange = (event) => {
    const selectedLootItem = lootItems.find(lootItem => lootItem.lootitemID === parseInt(event.target.value));
    onSelect(selectedLootItem);
  };

  return (
    <select onChange={handleChange}>
      <option value="">Select an LootItem</option>
      {lootItems.map((lootItem) => (
        <option key={lootItem.lootitemID} value={lootItem.lootitemID}>
          {lootItem.name}
        </option>
      ))}
    </select>
  );
};

export default LootItemsDropdown;