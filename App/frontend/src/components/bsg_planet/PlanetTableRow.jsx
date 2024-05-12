import axios from "axios";
import { BsTrash } from "react-icons/bs";
import { BiEditAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

/* eslint-disable react/prop-types */
const TableRow = ({ planet, fetchPlanet }) => {
  // Hook that allows us to navigate programmatically
  const navigate = useNavigate();
  // Redirect to edit planet page
  const handleEdit = () => {
    // We can access the id (and query the planet) with useParams() in the UpdatePlanet component
    navigate("/planets/edit/" + planet.id, { state: { planet } });
  };

  const deleteRow = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "planets/" + planet.id;
      const response = await axios.delete(URL);
      // Ensure that the planet was deleted successfully
      if (response.status === 204) {
        alert("Planet deleted successfully");
      }
    } catch (err) {
      alert(err.response.data.error || "Error deleting planet");
      console.log(err);
    }
    fetchPlanet();
  };

  return (
    <tr key={planet.id}>
      <td>{planet.id}</td>
      <td>{planet.name}</td>
      <td>{planet.population}</td>
      <td>{planet.language}</td>
      <td>{planet.capital}</td>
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
