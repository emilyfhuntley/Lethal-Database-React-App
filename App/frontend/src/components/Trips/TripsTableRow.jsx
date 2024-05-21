import axios from "axios";
import { BsTrash } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

/* eslint-disable react/prop-types */
const TableRow = ({ trip, fetchTrips }) => {
  // Hook that allows us to navigate programmatically
  const navigate = useNavigate();
  // Redirect to edit person page
  const handleEdit = () => {
    // We can access the id (and query the person) with useParams() in the UpdateTrip component
    navigate("/trips/edit/" + trip.tripID, { state: { trip } });
  };

  const deleteRow = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "trips/" + trip.tripID;
      const response = await axios.delete(URL);

      // Ensure that the person was deleted successfully
      if (response.status === 204) {
        alert("Trip deleted successfully");
      }
    } catch (err) {
      alert(err.response.data.error || "Error deleting trip");
      console.log(err);
    }
    fetchTrips();
  };

  const tripsMapping = {
    0: "No",
    1: "Yes"
  }
  
  console.log('trip:',trip);
  console.log('employeeeees:',trip.employee);
  return (
    <tr key={trip.tripID}>
      <td>{trip.tripID}</td>
      <td>{trip.date.slice(0,10)}</td>
      <td>{trip.quotaMet}</td>
      <td>{trip.employee}</td>
      <td>{trip.moon_name}</td>
      <td>{trip.weather}</td>
      <td>{trip.loot_items}</td>
      <td>{trip.monsters}</td>
      <td>
        <BiEditAlt onClick={handleEdit} size={25} style={{ cursor: "pointer" }} />
      </td>
      <td>
        <BsTrash onClick={deleteRow} size={25} style={{ cursor: "pointer" }} />
      </td>
    </tr>
  );
};

export default TableRow;
