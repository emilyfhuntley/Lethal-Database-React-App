import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MoonsDropdown = ({ onSelect }) => {
  const [moons, setMoons] = useState([]);

  const fetchMoons = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'moons';
      const response = await axios.get(URL);
      setMoons(response.data);
    } catch (error) {
      console.error('Error fetching moons:', error);
      alert('Error fetching moons from the server.');
    }
  };

  useEffect(() => {
    fetchMoons();
  }, []);

  const handleChange = (event) => {
    const selectedMoon = moons.find(moon => moon.moonID === parseInt(event.target.value));
    onSelect(selectedMoon);
  };

  return (
    <select onChange={handleChange}>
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