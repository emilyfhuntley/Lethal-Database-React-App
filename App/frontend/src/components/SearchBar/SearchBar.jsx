//Citation for the following function SearchBar:
//Date: 05/16/2024
//Copied and Adapted from:
//Source URL: https://salehmubashar.com/blog/create-a-search-bar-in-react-js

import { React, useState } from "react";
import TextField from "@mui/material/TextField";

// SearchBar takes inputText (the text typed in the search bar) and setInputText updates this state on the TripsPage
function SearchBar({ inputText, setInputText }) {
  // handler function for when text is entered into the search bar. 
  const inputHandler = (e) => { 
    // takes the text entered in the search bar and converts to lower case
    const lowerCaseText = e.target.value.toLowerCase(); 
    // update the inputText state variable
    setInputText(lowerCaseText);
  };

  return (
    <div className="main">
      <h2>Employee Search</h2>
      <div className="search">
        <TextField
          id="outlined-basic"
          variant="outlined"
          fullWidth
          label="Enter the first and/or last name of employee" //Set placeholder text
          value={inputText} // pass user input text in search bar for display
          onChange={inputHandler} // event handler for when a change in search bar is done
        />
      </div>
    </div>
  );
}

export default SearchBar;
