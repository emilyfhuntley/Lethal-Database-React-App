// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns filtered and sorted rows of moons in Moons
const getMoons = async (req, res) => {
  try {
    const { 
      sortBy = 'moonID',    // default sort column
      sortOrder = 'asc',    // default sort order
      name,
      visitCost,
      riskLevel
    } = req.query;

    // Start building the query
    let query = "SELECT * FROM Moons WHERE 1=1";
    const queryParams = [];

    // Add filter conditions if they exist
    if (name) {
      query += " AND name LIKE ?";
      queryParams.push(`%${name}%`);
    }
    if (visitCost) {
      query += " AND visitCost = ?";
      queryParams.push(parseFloat(visitCost));
    }
    if (riskLevel) {
      query += " AND riskLevel = ?";
      queryParams.push(parseInt(riskLevel));
    }

    // Validate sortBy to prevent SQL injection
    const allowedSortColumns = ['moonID', 'name', 'visitCost', 'riskLevel'];
    const validatedSortBy = allowedSortColumns.includes(sortBy) ? sortBy : 'moonID';
    
    // Validate sortOrder
    const validatedSortOrder = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Add sorting
    query += ` ORDER BY ${validatedSortBy} ${validatedSortOrder}`;

    // Execute the query
    const [rows] = await db.query(query, queryParams);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching moons from the database:", error);
    res.status(500).json({ error: "Error fetching moons" });
  }
};

// Returns a single moon by their unique ID from Moons
const getMoonByID = async (req, res) => {
  try {
    const moonID = req.params.id;
    const query = "SELECT * FROM Moons WHERE moonID = ?";
    const [result] = await db.query(query, [moonID]);
    // Check if moon was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Moon not found" });
    }
    const moon = result[0];
    res.json(moon);
  } catch (error) {
    console.error("Error fetching moon from the database:", error);
    res.status(500).json({ error: "Error fetching moon" });
  }
};

// Returns status of creation of new moon in Moons
const createMoon = async (req, res) => {
  try {
    const { name, visitCost, riskLevel } = req.body;
    const query =
      "INSERT INTO Moons (name, visitCost, riskLevel) VALUES (?, ?, ?)";

    const response = await db.query(query, [
      name,
      visitCost,
      riskLevel,
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating moon:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating moon" });
  }
};


const updateMoon = async (req, res) => {
  // Get the moon ID
  const moonID = req.params.id;
  // Get the moon object
  const newMoon = req.body;

  try {
    const [data] = await db.query("SELECT * FROM Moons WHERE moonID = ?", [
      moonID,
    ]);

    const oldMoon = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newMoon, oldMoon)) {
      const query =
        "UPDATE Moons SET name=?, visitCost=?, riskLevel=? WHERE moonID = ?";

      const values = [
        newMoon.name,
        newMoon.visitCost,
        newMoon.riskLevel,
        moonID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "Moon updated successfully." });
    }

    res.json({ message: "Moon details are the same, no update" });
  } catch (error) {
    console.log("Error updating Moon", error);
    res
      .status(500)
      .json({ error: `Error updating the moon with id ${moonID}` });
  }
};

// Endpoint to delete an moon from the database
const deleteMoon= async (req, res) => {
  console.log("Deleting moon with id:", req.params.id);
  const moonID = req.params.id;

  try {
    // Ensure the moon exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM Moons WHERE moonID = ?",
      [moonID]
    );

    // If the moon doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Moon not found");
    }

    // Delete the moon from Moons
    await db.query("DELETE FROM Moons WHERE moonID  = ?", [moonID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Moon deleted successfully" })
  } catch (error) {
    console.error("Error deleting moon from the database:", error);

    // User friendly message when deleting moon associated with trip. 'ER_ROW_IS_REFERENCED_2' is error code when a foreign key constraint fails
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({
        error: "Sorry, cannot delete moon associated with trip"
      });
    }
    
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getMoons,
  getMoonByID,
  createMoon,
  updateMoon,
  deleteMoon
};
