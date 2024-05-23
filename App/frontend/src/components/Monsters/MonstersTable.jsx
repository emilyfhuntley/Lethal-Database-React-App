//Citation for the following MonstersTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./MonstersTableRow";
import axios from "axios";

const MonstersTable = () => {
  // set state variable for monsters and its set function
  const [monsters, setMonsters] = useState([]);

  // Retreive data from Monsters table
  const fetchMonsters = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "monsters";
      const response = await axios.get(URL);
      setMonsters(response.data);
    } catch (error) {
      alert("Error fetching monsters from the server.");
      console.error("Error fetching monsters:", error);
    }
  };

  useEffect(() => {
    fetchMonsters();
  }, []);

  return (
    <div>
      <h2>Monsters Table</h2>
      {monsters.length === 0 ? ( // if no monsters found in database, display message stating data wasn't found
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No monsters in Monsters found.</p>
        </div>
      ) : ( // if at least one monster from database was found
        <table>
          <thead>
            {/*Create table headers for data to display on monsters page */}
            <tr>
              <th>Monster ID</th>
              <th>Species</th>
              <th>Killable</th>
              <th>Location</th>
              <th>Hostile</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {/*Iterate though each monster in the monster state variable and pass current iteration of monster and fetchMonsters function*/}
            {monsters.map((monster) => (
              <TableRow key={monster.id} monster={monster} fetchMonsters={fetchMonsters} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MonstersTable;
