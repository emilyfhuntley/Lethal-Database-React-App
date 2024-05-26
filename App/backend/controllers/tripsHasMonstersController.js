//Citation for the following tripsHasMonstersController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");


// Returns all rows of monsters in Monsters for Create, Update, and Delete
const getTripsHasMonstersUpdate = async (req, res) => {
  try {
    // Select all rows from the "Monsters" table
    const query = `SELECT tripMonsterID, tripID, monsterID, killed FROM TripsHasMonsters;`;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshasmonsters from the database:", error);
    res.status(500).json({ error: "Error fetching tripshasmonsters" });
  }
};


// Returns all rows of monsters in Monsters for viewing on page
const getTripsHasMonsters = async (req, res) => {
  try {
    // Select all rows from the "Monsters" table
    const query = 
    `SELECT TripsHasMonsters.tripMonsterID,
    CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) AS trip,
      Monsters.species,
      CASE TripsHasMonsters.killed
        WHEN 1 THEN 'Yes'
        WHEN 0 THEN 'No'
      END AS killed
    FROM TripsHasMonsters
    LEFT JOIN Trips ON TripsHasMonsters.tripID = Trips.tripID 
    INNER JOIN Moons ON Trips.moonID = Moons.moonID 
    LEFT JOIN Monsters ON TripsHasMonsters.monsterID = Monsters.monsterID
    GROUP BY TripsHasMonsters.tripMonsterID;`;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);

    // Logging rows to check if data is correct
    console.log("Fetched rows:", rows);

    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshasmonsters from the database:", error);
    res.status(500).json({ error: "Error fetching tripshasmonsters" });
  }
};

// Returns a single monster by their unique ID from Monsters
const getTripsHasMonstersByID = async (req, res) => {
  try {
    const tripMonsterID = req.params.id;
    const query = "SELECT * FROM TripsHasMonsters WHERE tripMonsterid = ?";
    const [result] = await db.query(query, [tripMonsterID]);
    // Check if monster was found
    if (result.length === 0) {
      return res.status(404).json({ error: "tripshasmonsters not found" });
    }
    const tripshasmonsters = result[0];
    res.json(tripshasmonsters);
  } catch (error) {
    console.error("Error fetching tripshasmonsters from the database:", error);
    res.status(500).json({ error: "Error fetching tripshasmonsters" });
  }
};

// Returns status of creation of new monster in Monsters
const createTripsHasMonsters = async (req, res) => {
  try {
    const { tripID, monsterID, killed } = req.body;
    const query =
      "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";

    const response = await db.query(query, [
      tripID,
      monsterID,
      killed
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating tripshasmonsters:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating tripshasmonsters" });
  }
};


const updateTripsHasMonsters = async (req, res) => {
  // Get the monster ID
  const tripMonsterID = req.params.id;
  // Get the monster object
  const newTripsHasMonsters = req.body;

  try {
    const [data] = await db.query("SELECT * FROM TripsHasMonsters WHERE tripMonsterID = ?", [
        tripMonsterID,
    ]);

    const oldTripsHasMonsters = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newTripsHasMonsters, oldTripsHasMonsters)) {
      const query =
        "UPDATE TripsHasMonsters SET tripID=?, monsterID=?, killed=? WHERE tripMonsterID = ?";

      const values = [
        newTripsHasMonsters.tripID,
        newTripsHasMonsters.monsterID,
        newTripsHasMonsters.killed,
        tripMonsterID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "TripsHasMonsters updated successfully." });
    }

    res.json({ message: "TripsHasMonsters details are the same, no update" });
  } catch (error) {
    console.log("Error updating TripsHasMonsters", error);
    res
      .status(500)
      .json({ error: `Error updating the TripsHasMonsters with id ${tripMonsterID}` });
  }
};

// Endpoint to delete an monster from the database
const deleteTripsHasMonsters = async (req, res) => {
  console.log("Deleting deleteTripsHasMonsters with id:", req.params.id);
  const tripMonsterID = req.params.id;

  try {
    // Ensure the monster exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM TripsHasMonsters WHERE tripMonsterID = ?",
      [tripMonsterID]
    );

    // If the monster doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("TripsHasMonsters not found");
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
    await db.query("DELETE FROM TripsHasMonsters WHERE tripMonsterID  = ?", [tripMonsterID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Monster deleted successfully" })
  } catch (error) {
    console.error("Error deleting monster from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getTripsHasMonstersUpdate,
  getTripsHasMonsters,
  getTripsHasMonstersByID,
  createTripsHasMonsters,
  updateTripsHasMonsters,
  deleteTripsHasMonsters
};
