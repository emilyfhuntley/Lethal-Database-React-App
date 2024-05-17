import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MonstersDropdown = ({ onSelect }) => {
  const [monsters, setMonsters] = useState([]);

  const fetchMonsters = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + 'monsters';
      const response = await axios.get(URL);
      setMonsters(response.data);
    } catch (error) {
      console.error('Error fetching monsters:', error);
      alert('Error fetching monsters from the server.');
    }
  };

  useEffect(() => {
    fetchMonsters();
  }, []);

  const handleMonsterChange = (event, monster) => {
    const isChecked = event.target.checked;
    const killedInput = event.target.nextElementSibling;
    const killed = killedInput.checked;
    console.log(`Monster Change - MonsterID: ${monster.monsterID}, isChecked: ${isChecked}, Killed: ${killed}`);
    onSelect(monster, isChecked, killed);
  };

  const handleKilledChange = (event, monster) => {
    const killed = event.target.checked;
    const isChecked = event.target.previousElementSibling.checked;
    console.log(`Killed Change - MonsterID: ${monster.monsterID}, isChecked: ${isChecked}, Killed: ${killed}`);
    onSelect(monster, isChecked, killed);
  };

  return (
    <div>
      <h4>Select Monsters</h4>
      {monsters.map((monster) => (
        <div key={monster.monsterID}>
          <input
            type="checkbox"
            value={monster.monsterID}
            onChange={(event) => handleMonsterChange(event, monster)}
          />
          {monster.species}
          <input
            type="checkbox"
            defaultChecked={false}
            onChange={(event) => handleKilledChange(event, monster)}
          />
          Killed
        </div>
      ))}
    </div>
  );
};

export default MonstersDropdown;
