// https://salehmubashar.com/blog/create-a-search-bar-in-react-js
import { React, useState } from "react";
import TextField from "@mui/material/TextField";

function SearchBar({ inputText, setInputText }) {
  const inputHandler = (e) => {
    const lowerCase = e.target.value.toLowerCase();
    setInputText(lowerCase);
  };

  return (
    <div className="main">
      <h2>Employee Search</h2>
      <div className="search">
        <TextField
          id="outlined-basic"
          variant="outlined"
          fullWidth
          label="Search"
          value={inputText}
          onChange={inputHandler}
        />
      </div>
    </div>
  );
}

export default SearchBar;
