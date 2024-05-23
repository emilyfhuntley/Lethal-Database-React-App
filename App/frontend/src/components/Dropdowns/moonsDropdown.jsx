import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MoonsDropdown = ({ onSelect, defaultValue }) => {
  const [moons, setMoons] = useState([]);
  const [selectedMoonID, setSelectedMoonID] = useState("");

  const fetchMoons = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'moons';
      const response = await axios.get(URL);
      setMoons(response.data);
      console.log('Fetched moons:', response.data);

      // Map defaultValue (moon_name) to moonID
      const defaultMoon = response.data.find(moon => moon.name === defaultValue);
      if (defaultMoon) {
        setSelectedMoonID(defaultMoon.moonID);
        onSelect(defaultMoon);
      }
    } catch (error) {
      console.error('Error fetching moons:', error);
      alert('Error fetching moons from the server.');
    }
  };

  useEffect(() => {
    fetchMoons();
  }, []);

  const handleChange = (event) => {
    const moonID = event.target.value;
    console.log('Moon selected:', moonID);
    setSelectedMoonID(moonID);
    const selectedMoon = moons.find(moon => moon.moonID === parseInt(moonID));
    onSelect(selectedMoon);
  };

  return (
    <select onChange={handleChange} value={selectedMoonID} required>
      <option value="">Select a Moon</option>
      {moons.map((moon) => (
        <option key={moon.moonID} value={moon.moonID}>
          {moon.name}
        </option>
      ))}
    </select>
  );
};

export default MoonsDropdown;
