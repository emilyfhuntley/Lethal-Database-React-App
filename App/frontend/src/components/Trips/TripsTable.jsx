import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsTableRow";
import axios from "axios";

const TripsTable = () => {
  const [trips, setTrips] = useState([]);

  const fetchTrips = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "trips";
      const response = await axios.get(URL);
      setTrips(response.data);
    } catch (error) {
      alert("Error fetching trips from the server.");
      console.error("Error fetching trips:", error);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <div>
      <h2>Trips Table</h2>
      {trips.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No trips in Trips found.</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Trip ID</th>
              <th>Date</th>
              <th>quotaMet</th>
              <th>Employee</th>
              <th>Moon</th>
              <th>Weather</th>
              <th>Loot Collected</th>
              <th>Monsters Seen</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <TableRow key={trip.id} trip={trip} fetchTrips={fetchTrips} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TripsTable;
