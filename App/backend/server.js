//Citation for the following server.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

const express = require("express");
const cors = require("cors");
require("dotenv").config();


const app = express();
const PORT = process.env.PORT || 8500;

// Middleware:

// If on FLIP, use cors() middleware to allow cross-origin requests from the frontend with your port number:
// EX (local): http://localhost:5173 
// EX (FLIP/classwork) http://flip3.engr.oregonstate.edu:5173
app.use(cors({ credentials: true, origin: "*" }));
app.use(express.json());

// API Routes for backend CRUD:
app.use("/api/employees", require("./routes/employeesRoutes"));
app.use("/api/monsters", require("./routes/monstersRoutes"));
app.use("/api/lootitems", require("./routes/lootItemsRoutes"));
app.use("/api/moons", require("./routes/moonsRoutes"));
app.use("/api/trips", require("./routes/tripsRoutes"));
app.use("/api/tripshasmonsters", require("./routes/tripsHasMonstersRoutes"));
app.use("/api/tripshaslootitems", require("./routes/tripsHasLootItemsRoutes"));
app.use("/api/resetdatabase", require("./routes/resetRoutes"));

// Add your Connect DB Activitiy Code Below:

// Match to your database config route
const db = require('./database/config.js');

// define a new GET request with express:


// End Connect DB Activity Code.


app.listen(PORT, () => {
  // Change this text to whatever FLIP server you're on
  console.log(`Server running:  http://classwork.engr.oregonstate.edu:${PORT}...`);
});
