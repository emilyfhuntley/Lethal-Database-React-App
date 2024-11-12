const mysql = require("mysql2/promise");
require("dotenv").config();

let pool;

// Add logging to debug
console.log("JAWSDB_URL exists:", !!process.env.JAWSDB_URL);

// If JAWSDB_URL exists (Heroku production environment), use it
if (process.env.JAWSDB_URL) {
  console.log("Creating pool with JAWSDB_URL");
  pool = mysql.createPool(process.env.JAWSDB_URL);
} else {
  console.log("Creating pool with local config");
  // Local development database configuration
  pool = mysql.createPool({
    connectionLimit: 10,
    waitForConnections: true,
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "your_default_password",
    database: process.env.DB_DATABASE || "your_default_database",
  });
}

// Test the connection
pool.getConnection()
  .then(connection => {
    console.log("Database connected successfully");
    connection.release();
  })
  .catch(err => {
    console.error("Error connecting to the database:", err);
  });

module.exports = pool;