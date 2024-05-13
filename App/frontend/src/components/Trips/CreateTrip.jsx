import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateTrip() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    quotaMet: "",
    weather: "",
    moonID: "",
    employeeID: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new moon object from the formData
    const newMoon = {
      date: formData.date,
      quotaMet: formData.quotaMet,
      weather: formData.weather,
      moonID: formData.moonID,
      employeeID: formData.employeeID,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "trips";
      const response = await axios.post(URL, newTrip);
      if (response.status === 201) {
        navigate("/trips");
      } else {
        alert("Error creating trip");
      }
    } catch (error) {
      alert("Error creating trip");
      console.error("Error creating trip:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      date: "",
      quotaMet: "",
      weather: "",
      moonID: "",
      employeeID: ""
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <>
      <h2>Create Trip</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Date</label>
        <input
          type="date"
          name="date"
          defaultValue={formData.date}
          onChange={handleInputChange}
        />
        <label htmlFor="quotaMet">Quota Met</label>
        <input
          type="text"
          name="quotaMet"
          defaultValue={formData.quotaMet}
          onChange={handleInputChange}
        />
        <label htmlFor="weather">Weather</label>
        <input
          type="text"
          name="weather"
          value={formData.weather}
          onChange={handleInputChange}
        />
        <label htmlFor="moonID">Moon</label>
        <input
          type="text"
          name="moonID"
          value={formData.moonID}
          onChange={handleInputChange}
        />
        <button type="submit">Create Trip</button>
      </form>
    </>
  );
}

export default CreateTrip;
