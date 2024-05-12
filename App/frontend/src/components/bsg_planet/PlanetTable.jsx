import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./PlanetTableRow";
import axios from "axios";

const PlanetTable = () => {
  const [planet, setPlanet] = useState([]);

  const fetchPlanet = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "planets";
      const response = await axios.get(URL);
      setPlanet(response.data);
    } catch (error) {
      alert("Error fetching planet from the server.");
      console.error("Error fetching planet:", error);
    }
  };

  useEffect(() => {
    fetchPlanet();
  }, []);

  return (
    <div>
      <h2>BSG Planet Table</h2>
      {planet.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No planets on bsg found.</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Planet ID</th>
              <th>Name</th>
              <th>Population</th>
              <th>Language</th>
              <th>Capital</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {planet.map((planet) => (
              <TableRow key={planet.id} planet={planet} fetchPlanet={fetchPlanet} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PlanetTable;
