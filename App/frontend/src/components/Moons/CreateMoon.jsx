import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateMoon() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    visitCost: "",
    riskLevel: "",
  });
  
  const handleSubmit = async (e) => {
    // Prevent page reload
    e.preventDefault();
    // Create a new moon object from the formData
    const newMoon = {
      name: formData.name,
      visitCost: formData.visitCost,
      riskLevel: formData.riskLevel,
    };

    try {
      const URL = import.meta.env.VITE_API_URL + "moons";
      const response = await axios.post(URL, newMoon);
      if (response.status === 201) {
        navigate("/moons");
      } else {
        alert("Error creating moon");
      }
    } catch (error) {
      alert("Error creating moon");
      console.error("Error creating moon:", error);
    }
    // Reset the form fields
    resetFormFields();
  };

  const resetFormFields = () => {
    setFormData({
      name: "",
      visitCost: "",
      riskLevel: "",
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
      <h2>Create Moon</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          defaultValue={formData.name}
          onChange={handleInputChange}
        />
        <label htmlFor="visitCost">Visit Cost</label>
        <input
          type="text"
          name="visitCost"
          defaultValue={formData.visitCost}
          onChange={handleInputChange}
        />
        <label htmlFor="riskLevel">Risk Level</label>
        <input
          type="text"
          name="riskLevel"
          value={formData.riskLevel}
          onChange={handleInputChange}
        />
        <button type="submit">Create Moon</button>
      </form>
    </>
  );
}

export default CreateMoon;
