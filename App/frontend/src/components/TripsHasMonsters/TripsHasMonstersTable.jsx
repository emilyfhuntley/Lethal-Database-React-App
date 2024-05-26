//Citation for the following TripsHasMonstersTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsHasMonstersTableRow";
import axios from "axios";

const TripsHasMonstersTable = () => {
  const [tripshasmonsters, setTripsHasMonsters] = useState([]);

  const fetchTripsHasMonsters = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "tripshasmonsters";
      const response = await axios.get(URL);
      setTripsHasMonsters(response.data);

      // Log the response data
      console.log("API Response:", response.data);

    } catch (error) {
      alert("Error fetching tripshasmonsters from the server.");
      console.error("Error fetching tripshasmonsters:", error);
    }
  };

  useEffect(() => {
    fetchTripsHasMonsters();
  }, []);

  return (
    <div>
      <h2>TripsHasMonsters Table</h2>
      {tripshasmonsters.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No tripshasmonsters in tripshasmonsters found.</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>TripsHasMonsters ID</th>
              <th>Trip Details</th>
              <th>Monster Species</th>
              <th>Killed</th>
              {/* <th>Edit</th>
              <th>Delete</th> */}
            </tr>
          </thead>
          <tbody>
            {tripshasmonsters.map((tripshasmonsters) => (
              <TableRow key={tripshasmonsters.id} tripshasmonsters={tripshasmonsters} fetchTripsHasMonsters={fetchTripsHasMonsters} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TripsHasMonstersTable;
