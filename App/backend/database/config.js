const mysql = require("mysql2/promise");
require("dotenv").config();

let pool;

// If JAWSDB_URL exists (Heroku production environment), use it
if (process.env.JAWSDB_URL) {
  pool = mysql.createPool(process.env.JAWSDB_URL);
} else {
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

module.exports = pool;