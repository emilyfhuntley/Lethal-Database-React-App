// https://www.robinwieruch.de/react-button/
import React, { useState } from 'react';
import axios from 'axios';

const ResetButton = () => {
  const [resetStatus, setResetStatus] = useState(null);

  const handleClick = async () => {
    try {
      const URL = import.meta.env.VITE_API_URL + "resetdatabase";
      const response = await axios.get(URL);
      if (response.status === 200) {
        setResetStatus('Database reset successfully');
      } else {
        setResetStatus('Failed to reset database');
      }
    } catch (error) {
      console.error("Error resetting database:", error);
      setResetStatus('Error resetting database');
    }
  };

  return (
    <div>
      <button type="button" onClick={handleClick}>
        Reset Database
      </button>
      {resetStatus && <p>{resetStatus}</p>}
    </div>
  );
};

export default ResetButton;
