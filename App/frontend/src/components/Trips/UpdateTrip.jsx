import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";

const UpdateTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevTrip = location.state.trip;

  const [formData, setFormData] = useState({
    date: prevTrip.date || '',
    quotaMet: prevTrip.quotaMet || '',
    weather: prevTrip.weather || '',
    moonID: prevTrip.moonID || '',
    employeeID: prevTrip.employeeID || ''
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevMoon
    if (JSON.stringify(formData) === JSON.stringify({
      date: prevTrip.date || '',
      quotaMet: prevTrip.quotaMet || '',
      weather: prevTrip.weather || '',
      moonID: prevTrip.moonID || '',
      employeeID: prevTrip.employeeID || ''
    })) {
      alert("No changes made.");
      return false;
    }
    return true
  }

  const handleSubmit = async (event) => {
    // Stop default form behavior which is to reload the page
    event.preventDefault();
    // Check if formData is equal to prevMoon
    if (isUpdate()){
      try {
        const URL = import.meta.env.VITE_API_URL + "trips/" + id;
        const response = await axios.put(URL, formData);
        if (response.status !== 200) {
          alert("Error updating trip");
        } else {
          alert(response.data.message);
          // Redirect to trips page
          navigate("/trips");
        }
      } catch (err) {
        console.log("Error updating trip:", err);
      }
    }
  };

  return (
    <div>
      <h2>Update Trip</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Date</label>
          <input
            type="date"
            name="date"
            onChange={handleInputChange}
            required
            defaultValue={prevTrip.date}
          />
        </div>
        <div>
          <label>Quota Met</label>
          <input
            type="text"
            name="quotaMet"
            onChange={handleInputChange}
            required
            defaultValue={prevTrip.quotaMet}
          />
        </div>
        <div>
          <label>Weather</label>
          <input
            type="text"
            name="weather"
            onChange={handleInputChange}
            defaultValue={prevTrip.weather}
          />
        </div>
        <div>
          <label>Moon ID</label>
          <input
            type="text"
            name="moonID"
            onChange={handleInputChange}
            defaultValue={prevTrip.moonID}
          />
        </div>
        <div>
          <label>Employee ID</label>
          <input
            type="text"
            name="employeeID"
            onChange={handleInputChange}
            defaultValue={prevTrip.employeeID}
          />
        </div>
        <button type="button" onClick={() => navigate("/trips")}>
          Cancel
        </button>
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateTrip;

