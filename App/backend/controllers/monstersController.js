//Citation for the following monstersController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns all rows of monsters in Monsters
const getMonsters = async (req, res) => {
  try {
    // Select all rows from the "Monsters" table
    const query = "SELECT * FROM Monsters";
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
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
    const query = "SELECT * FROM Monsters WHERE id = ?";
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

    // Delete related records from the intersection table (see FK contraints bsg_cert_people)
    //const [response] = await db.query(
      //"DELETE FROM bsg_cert_people WHERE pid = ?",
      //[personID]
    //);

    //console.log(
      //"Deleted",
      //response.affectedRows,
      //"rows from bsg_cert_people intersection table"
    //);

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
