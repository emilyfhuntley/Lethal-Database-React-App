const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./database/config");

const app = express();
const PORT = process.env.PORT || 8500;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:18924";

app.use(cors({
  origin: [
    "http://localhost:18924",
    "https://lethal-database-frontend-aba9d55b6a2d.herokuapp.com"
  ],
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