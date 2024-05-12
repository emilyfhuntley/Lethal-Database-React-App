import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreatePlanet() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    population: "",
    language: "",
    capital: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new person object from the formData
    const newPlanet = {
      name: formData.name,
      population: formData.population,
      language: formData.language,
      capital: formData.capital,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "planet";
      const response = await axios.post(URL, newPerson);
      if (response.status === 201) {
        navigate("/planet");
      } else {
        alert("Error creating planet");
      }
    } catch (error) {
      alert("Error creating planet");
      console.error("Error creating planet:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      name: "",
      population: "",
      language: "",
      capital: "",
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
      <h2>Create BSG Planet</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">name</label>
        <input
          type="text"
          name="name"
          defaultValue={formData.name}
          onChange={handleInputChange}
        />
        <label htmlFor="population">population</label>
        <input
          type="text"
          name="population"
          defaultValue={formData.population}
          onChange={handleInputChange}
        />
        <label htmlFor="language">Language</label>
        <input
          type="text"
          name="homeworld"
          value={formData.language}
          onChange={handleInputChange}
        />
        <label htmlFor="capital">Capital</label>
        <input type="text" name="capital" value={formData.capital} onChange={handleInputChange} />
        <button type="submit">Create Planet</button>
      </form>
    </>
  );
}

export default CreatePlanet;
