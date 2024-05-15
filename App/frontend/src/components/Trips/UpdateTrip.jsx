import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocation } from "react-router-dom";
import MoonsDropdown from '../Dropdowns/moonsDropdown/';
import EmployeesDropdown from '../Dropdowns/employeesDropdown/';
import LootItemsDropdown from '../Dropdowns/lootItemsDropdown/';
import MonstersDropdown from '../Dropdowns/monstersDropdown/';


const UpdateTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const prevTrip = location.state.trip;

  const quotaMetMapping = {
    "No": 0,
    "Yes": 1
};

useEffect(() => {
  const quotaMetMapped = quotaMetMapping[prevTrip.quotaMet];
  setFormData({
    date: prevTrip.date || '',
    quotaMet: quotaMetMapped === 0 ? '0' : '1',
    weather: prevTrip.weather || 'clear',
    moon_name: prevTrip.moon_name || '',
    employeeID: prevTrip.employeeID || ''
  });
}, [prevTrip]); 

const [formData, setFormData] = useState({
  date: prevTrip.date || '',
  quotaMet: '',
  weather: prevTrip.weather || 'clear',
  moon_name: prevTrip.moon_name || '',
  employeeID: prevTrip.employeeID || '',
  lootItems: prevTrip.lootItems || [],
  monsters: prevTrip.monsters || []
});


  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function isUpdate(){
    // Check if formData is equal to prevTrip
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

  const handleMoonSelect = (selectedMoon) => {
    setFormData((prevData) => ({
      ...prevData,
      moonID: selectedMoon ? selectedMoon.moonID : "",
    }));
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
            Value={prevTrip.date}
          />
        </div>

        <div>
          <label htmlFor="quotaMet">Quota Met</label>
          <select name="quotaMet" value={formData.quotaMet} onChange={handleInputChange}>
            <option value="">&nbsp;</option>
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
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
          <label htmlFor="moonID">Moon</label>
          <MoonsDropdown onSelect={handleMoonSelect} defaultValue={formData.moon_name} />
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