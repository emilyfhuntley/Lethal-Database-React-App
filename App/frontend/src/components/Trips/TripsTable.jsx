import { useState, useEffect } from "react";
import { RiCreativeCommonsZeroFill } from "react-icons/ri";
import TableRow from "./TripsTableRow";
import axios from "axios";

const TripsTable = ({ searchText }) => {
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

  const filteredTrips = trips.filter((trip) =>
    trip.employee ? trip.employee.toLowerCase().includes(searchText.toLowerCase()) : false
  );
  
  const displayTrips = searchText ? filteredTrips : trips;

  return (
    <div>
      <h2>Trips Table</h2>
      {trips.length === 0 ? (
        <div>
          <RiCreativeCommonsZeroFill size={70} color="#ccc" />
          <p>No trips found.</p>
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
            {displayTrips.length === 0 ? (
              <tr>
                <td colSpan="10">No trips match the search criteria.</td>
              </tr>
            ) : (
              displayTrips.map((trip) => (
                <TableRow key={trip.id} trip={trip} fetchTrips={fetchTrips} />
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TripsTable;