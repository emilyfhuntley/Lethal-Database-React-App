const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./database/config");

const app = express();
const PORT = process.env.PORT || 8500;
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:18924";

// Allowed origins for CORS
const allowedOrigins = [
  frontendUrl,
  'https://lethaldatabase.com',
  'https://www.lethaldatabase.com'
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1 || origin.match(/\.lethaldatabase\.com$/)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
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