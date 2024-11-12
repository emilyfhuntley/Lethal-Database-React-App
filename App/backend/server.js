//Citation for the following server.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./database/config");

const app = express();
const PORT = process.env.PORT || 8500;

app.use(cors({
  origin: "http://localhost:18924",  // Frontend URL
  credentials: true
}));
app.use(express.json());

// Test route to check database connection
app.get('/api/test', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    res.json(rows);
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).send('Database connection error');
  }
});

// API Routes for backend CRUD:
app.use("/api/employees", require("./routes/employeesRoutes"));
app.use("/api/monsters", require("./routes/monstersRoutes"));
app.use("/api/lootitems", require("./routes/lootItemsRoutes"));
app.use("/api/moons", require("./routes/moonsRoutes"));
app.use("/api/trips", require("./routes/tripsRoutes"));
app.use("/api/tripshasmonsters", require("./routes/tripsHasMonstersRoutes"));
app.use("/api/tripshaslootitems", require("./routes/tripsHasLootItemsRoutes"));
app.use("/api/resetdatabase", require("./routes/resetRoutes"));

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}...`);
});