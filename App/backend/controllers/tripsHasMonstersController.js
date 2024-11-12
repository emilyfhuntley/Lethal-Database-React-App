// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");


// Returns all rows of TripsHasMonsters in TripsHasMonsters for Create, Update, and Delete on Trips form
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


// Returns filtered and sorted rows of TripsHasMonsters
const getTripsHasMonsters = async (req, res) => {
  try {
    const { 
      sortBy = 'tripMonsterID',  // default sort column
      sortOrder = 'asc',         // default sort order
      trip,                      // filter by trip info
      species,                   // filter by monster species
      killed,                    // filter by killed status
      moonName,                  // filter by moon name
      date                       // filter by date
    } = req.query;

    // Start building the query with joins
    let query = `
      SELECT 
        TripsHasMonsters.tripMonsterID,
        CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) AS trip,
        Monsters.species,
        CASE TripsHasMonsters.killed
          WHEN 1 THEN 'Yes'
          WHEN 0 THEN 'No'
        END AS killed,
        Trips.date AS raw_date,
        Moons.name AS moon_name
      FROM TripsHasMonsters
      LEFT JOIN Trips ON TripsHasMonsters.tripID = Trips.tripID 
      INNER JOIN Moons ON Trips.moonID = Moons.moonID 
      LEFT JOIN Monsters ON TripsHasMonsters.monsterID = Monsters.monsterID
      WHERE 1=1
    `;

    const queryParams = [];

    // Add filter conditions if they exist
    if (trip) {
      query += " AND CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) LIKE ?";
      queryParams.push(`%${trip}%`);
    }
    if (species) {
      query += " AND Monsters.species LIKE ?";
      queryParams.push(`%${species}%`);
    }
    if (killed !== undefined) {
      query += " AND TripsHasMonsters.killed = ?";
      queryParams.push(killed === 'Yes' ? 1 : 0);
    }
    if (moonName) {
      query += " AND Moons.name LIKE ?";
      queryParams.push(`%${moonName}%`);
    }
    if (date) {
      query += " AND DATE(Trips.date) = ?";
      queryParams.push(date);
    }

    // Validate sortBy to prevent SQL injection
    const allowedSortColumns = {
      'tripMonsterID': 'TripsHasMonsters.tripMonsterID',
      'trip': 'trip',
      'species': 'Monsters.species',
      'killed': 'TripsHasMonsters.killed',
      'date': 'Trips.date',
      'moon_name': 'Moons.name'
    };
    
    const validatedSortBy = allowedSortColumns[sortBy] || 'TripsHasMonsters.tripMonsterID';
    const validatedSortOrder = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Add group by and order by
    query += `
      GROUP BY 
        TripsHasMonsters.tripMonsterID
      ORDER BY ${validatedSortBy} ${validatedSortOrder}
    `;

    // Execute the query
    const [rows] = await db.query(query, queryParams);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshasmonsters from the database:", error);
    res.status(500).json({ error: "Error fetching tripshasmonsters" });
  }
};


// Returns a single TripsHasMonsters by their unique ID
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

// Returns status of creation of new M:M entry in TripsHasMonsters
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

// Update TripsHasMonsters entry based on ID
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

// Endpoint to delete an entry from the database for TripsHasMonsters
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


    // Delete the entry from TripsHasMonsters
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
