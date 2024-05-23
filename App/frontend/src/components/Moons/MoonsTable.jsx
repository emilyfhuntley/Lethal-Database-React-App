//Citation for the following MoonsTable file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./MoonsTableRow";
import axios from "axios";

const MoonsTable = () => {
  // set state variable for moons and its set function
  const [moons, setMoons] = useState([]);

  // Retreive data from Moons table
  const fetchMoons = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "moons";
      const response = await axios.get(URL);
      setMoons(response.data);
    } catch (error) {
      alert("Error fetching moons from the server.");
      console.error("Error fetching moons:", error);
    }
  };

  useEffect(() => {
    fetchMoons();
  }, []);

  return (
    <div>
      <h2>Moons Table</h2>
      {moons.length === 0 ? ( // if no moons found in database, display message stating data wasn't found
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No moon in Moons found.</p>
        </div>
      ) : ( // if at least one moon from database was found
        <table>
          <thead>
            {/*Create table headers for data to display on moons page */}
            <tr>
              <th>Moon ID</th>
              <th>Name</th>
              <th>Visit Cost</th>
              <th>Risk Level</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {/*Iterate though each moon in the moons state variable and pass current iteration of moon and fetchMoons function*/}
            {moons.map((moon) => (
              <TableRow key={moon.id} moon={moon} fetchMoons={fetchMoons} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MoonsTable;
