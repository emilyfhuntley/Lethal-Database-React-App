import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./MonstersTableRow";
import axios from "axios";

const MonstersTable = () => {
  const [monsters, setMonsters] = useState([]);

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
      {monsters.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No monsters in Monsters found.</p>
        </div>
      ) : (
        <table>
          <thead>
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
