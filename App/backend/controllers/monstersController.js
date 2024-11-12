// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns filtered and sorted rows of monsters in Monsters
const getMonsters = async (req, res) => {
  try {
    const { 
      sortBy = 'monsterID',  // default sort column
      sortOrder = 'asc',     // default sort order
      species,
      killable,
      location,
      hostile
    } = req.query;

    // Start building the query
    let query = "SELECT * FROM Monsters WHERE 1=1";
    const queryParams = [];

    // Add filter conditions if they exist
    if (species) {
      query += " AND species LIKE ?";
      queryParams.push(`%${species}%`);
    }
    if (killable !== undefined) {
      query += " AND killable = ?";
      queryParams.push(killable);
    }
    if (location) {
      query += " AND location LIKE ?";
      queryParams.push(`%${location}%`);
    }
    if (hostile !== undefined) {
      query += " AND hostile = ?";
      queryParams.push(hostile);
    }

    // Validate sortBy to prevent SQL injection
    const allowedSortColumns = ['monsterID', 'species', 'killable', 'location', 'hostile'];
    const validatedSortBy = allowedSortColumns.includes(sortBy) ? sortBy : 'monsterID';
    
    // Validate sortOrder
    const validatedSortOrder = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Add sorting
    query += ` ORDER BY ${validatedSortBy} ${validatedSortOrder}`;

    // Execute the query
    const [rows] = await db.query(query, queryParams);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching monsters from the database:", error);
    res.status(500).json({ error: "Error fetching monsters" });
  }
};

// Returns a single monster by their unique ID from Monsters
const getMonsterByID = async (req, res) => {
  try {
    const monsterID = req.params.id;
    const query = "SELECT * FROM Monsters WHERE monsterID = ?";
    const [result] = await db.query(query, [monsterID]);
    // Check if monster was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Monster not found" });
    }
    const monster = result[0];
    res.json(monster);
  } catch (error) {
    console.error("Error fetching monster from the database:", error);
    res.status(500).json({ error: "Error fetching monster" });
  }
};

// Returns status of creation of new monster in Monsters
const createMonster = async (req, res) => {
  try {
    const { species, killable, location, hostile } = req.body;
    const query =
      "INSERT INTO Monsters (species, killable, location, hostile) VALUES (?, ?, ?, ?)";

    const response = await db.query(query, [
      species,
      killable,
      location,
      hostile,
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating monster:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating monster" });
  }
};


const updateMonster = async (req, res) => {
  // Get the monster ID
  const monsterID = req.params.id;
  // Get the monster object
  const newMonster = req.body;

  try {
    const [data] = await db.query("SELECT * FROM Monsters WHERE monsterID = ?", [
      monsterID,
    ]);

    const oldMonster = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newMonster, oldMonster)) {
      const query =
        "UPDATE Monsters SET species=?, killable=?, location=?, hostile=? WHERE monsterID = ?";

      const values = [
        newMonster.species,
        newMonster.killable,
        newMonster.location,
        newMonster.hostile,
        monsterID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "Monster updated successfully." });
    }

    res.json({ message: "Monster details are the same, no update" });
  } catch (error) {
    console.log("Error updating Monster", error);
    res
      .status(500)
      .json({ error: `Error updating the monster with id ${monsterID}` });
  }
};

// Endpoint to delete an monster from the database
const deleteMonster = async (req, res) => {
  console.log("Deleting monster with id:", req.params.id);
  const monsterID = req.params.id;

  try {
    // Ensure the monster exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM Monsters WHERE monsterID = ?",
      [monsterID]
    );

    // If the monster doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Monster not found");
    }

    // Delete the monster from Monsters
    await db.query("DELETE FROM Monsters WHERE monsterID  = ?", [monsterID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Monster deleted successfully" })
  } catch (error) {
    console.error("Error deleting monster from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getMonsters,
  getMonsterByID,
  createMonster,
  updateMonster,
  deleteMonster
};
