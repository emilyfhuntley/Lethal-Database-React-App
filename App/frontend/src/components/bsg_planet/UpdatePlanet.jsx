import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdatePlanet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevPlanet = location.state.planet;

  const [formData, setFormData] = useState({
    fname: prevPlanet.name || '',
    lname: prevPlanet.population || '',
    homeworld: prevPlanet.language || '',
    age: prevPlanet.capital || '',
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevPlanet
    if (JSON.stringify(formData) === JSON.stringify({
      fname: prevPlanet.name || '',
      lname: prevPlanet.population || '',
      homeworld: prevPlanet.language || '',
      age: prevPlanet.capital || '',
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevPlanet
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "people/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating planet");
        } else {
          alert(response.data.message);
          // Redirect to people page
          navigate("/people");
        }
      } catch (err) {
        console.log("Error updating planet:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Planet</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="name"
            onChange={handleInputChange}
            required
            defaultValue={prevPlanet.name}
          />
        </div>
        <div>
          <label>Population:</label>
          <input
            type="text"
            name="population"
            onChange={handleInputChange}
            required
            defaultValue={prevPlanet.population}
          />
        </div>
        <div>
          <label>Language</label>
          <input
            type="text"
            name="language"
            onChange={handleInputChange}
            defaultValue={prevPlanet.language}
          />
        </div>
        <div>
          <label>Capital:</label>
          <input
            type="text"
            name="capital"
            onChange={handleInputChange}
            required
            defaultValue={prevPlanet.age}
          />
        </div>
        <button type="button" onClick={() => navigate("/planets")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdatePlanet;

