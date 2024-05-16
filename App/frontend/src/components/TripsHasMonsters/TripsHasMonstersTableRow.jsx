import axios from "axios";
import { BsTrash } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

/* eslint-disable react/prop-types */
const TableRow = ({ tripshasmonsters, fetchTripsHasMonsters}) => {
  // Hook that allows us to navigate programmatically
  const navigate = useNavigate();
  // Redirect to edit person page
  const handleEdit = () => {
    // We can access the id (and query the person) with useParams() in the UpdateMonster component
    navigate("/tripshasmonsters/edit/" + tripshasmonsters.tripMonsterID, { state: { tripshasmonsters } });
  };

  const deleteRow = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "tripshasmonsters/" + tripshasmonsters.tripMonsterID;
      const response = await axios.delete(URL);
      // Ensure that the monster was deleted successfully
      if (response.status === 204) {
        alert("Monster deleted successfully");
      }
    } catch (err) {
      alert(err.response.data.error || "Error deleting monster");
      console.log(err);
    }
    fetchTripsHasMonsters();
  };

  return (
    <tr key={tripshasmonsters.tripMonsterID}>
      <td>{tripshasmonsters.tripMonsterID}</td>
      <td>{tripshasmonsters.trip}</td>
      <td>{tripshasmonsters.Monster_Species}</td>
      <td>{tripshasmonsters.killed}</td>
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
