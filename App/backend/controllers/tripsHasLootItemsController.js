// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns filtered and sorted rows from TripsHasLootItems and related tables
const getTripsHasLootItems = async (req, res) => {
  try {
    const { 
      sortBy = 'tripLootItemID',  // default sort column
      sortOrder = 'asc',          // default sort order
      trip,                       // filter by trip (includes moon name and date)
      name,                       // filter by loot item name
      quantity,                   // filter by quantity
      moonName,                   // filter specifically by moon name
      date                        // filter specifically by date
    } = req.query;

    // Start building the base query with joins
    let query = `
      SELECT 
        TripsHasLootItems.tripLootItemID,
        CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) AS trip,
        LootItems.name,
        TripsHasLootItems.quantity,
        Trips.date AS raw_date,
        Moons.name AS moon_name
      FROM TripsHasLootItems
      LEFT JOIN Trips ON TripsHasLootItems.tripID = Trips.tripID 
      INNER JOIN Moons ON Trips.moonID = Moons.moonID 
      LEFT JOIN LootItems ON TripsHasLootItems.lootItemID = LootItems.lootItemID
      WHERE 1=1
    `;

    const queryParams = [];

    // Add filter conditions if they exist
    if (trip) {
      query += " AND CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) LIKE ?";
      queryParams.push(`%${trip}%`);
    }
    if (name) {
      query += " AND LootItems.name LIKE ?";
      queryParams.push(`%${name}%`);
    }
    if (quantity) {
      query += " AND TripsHasLootItems.quantity = ?";
      queryParams.push(parseInt(quantity));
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
      'tripLootItemID': 'TripsHasLootItems.tripLootItemID',
      'trip': 'trip',
      'name': 'LootItems.name',
      'quantity': 'TripsHasLootItems.quantity',
      'date': 'Trips.date',
      'moon_name': 'Moons.name'
    };
    
    const validatedSortBy = allowedSortColumns[sortBy] || 'TripsHasLootItems.tripLootItemID';
    const validatedSortOrder = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Add sorting
    query += ` ORDER BY ${validatedSortBy} ${validatedSortOrder}`;

    // Execute the query
    const [rows] = await db.query(query, queryParams);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshaslootitems from the database:", error);
    res.status(500).json({ error: "Error fetching tripshaslootitems" });
  }
};

// Returns all rows of items in LootItems, for use on Trips page
const getTripsHasLootItemsUpdate = async (req, res) => {
  try {
    // Select all rows from the LootItems table
    const query = `SELECT tripLootItemID, tripID, lootItemID, quantity FROM TripsHasLootItems;`;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshaslootitems from the database:", error);
    res.status(500).json({ error: "Error fetching tripshaslootitems" });
  }
};

// Returns a single item by their unique ID from TripsHasLootItems
const getTripsHasLootItemsByID = async (req, res) => {
  try {
    const tripLootItemID = req.params.id;
    const query = "SELECT * FROM TripsHasLootItems WHERE tripLootItemID = ?";
    const [result] = await db.query(query, [tripLootItemID]);
    // Check if item was found
    if (result.length === 0) {
      return res.status(404).json({ error: "tripshaslootitems not found" });
    }
    const tripshaslootitems = result[0];
    res.json(tripshaslootitems);
  } catch (error) {
    console.error("Error fetching tripshaslootitems from the database:", error);
    res.status(500).json({ error: "Error fetching tripshaslootitems" });
  }
};

// Returns status of creation of new M:M entry in TripsHasLootItems
const createTripsHasLootItems = async (req, res) => {
  try {
    const { tripID, lootItemID, quantity } = req.body;
    const query =
      "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";

    const response = await db.query(query, [
      tripID,
      lootItemID,
      quantity
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating tripshaslootitems:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating tripshaslootitems" });
  }
};

// Update TripsHasLootItems entry
const updateTripsHasLootItems = async (req, res) => {
  // Get the TripsHasLootItems ID
  const tripLootItemID = req.params.id;
  // Get the TripsHasLootItems object
  const newTripsHasLootItems = req.body;

  try {
    const [data] = await db.query("SELECT * FROM TripsHasLootItems WHERE tripLootItemID = ?", [
        tripLootItemID,
    ]);

    const oldTripsHasLootItems = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newTripsHasLootItems, oldTripsHasLootItems)) {
      const query =
        "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";

      const values = [
        newTripsHasLootItems.tripID,
        newTripsHasLootItems.lootItemID,
        newTripsHasLootItems.quantity,
        tripLootItemID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "TripsHasLootItems updated successfully." });
    }

    res.json({ message: "TripsHasLootItems details are the same, no update" });
  } catch (error) {
    console.log("Error updating TripsHasLootItems", error);
    res
      .status(500)
      .json({ error: `Error updating the TripsHasLootItems with id ${tripLootItemID}` });
  }
};

// Endpoint to delete a TripsHasLootItems entry from the database
const deleteTripsHasLootItems = async (req, res) => {
  console.log("Deleting deleteTripsHasLootItems with id:", req.params.id);
  const tripLootItemID = req.params.id;

  try {
    // Ensure the TripsHasLootItems exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM TripsHasLootItems WHERE tripLootItemID = ?",
      [tripLootItemID]
    );

    // If the TripsHasLootItems doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("TripsHasLootItems not found");
    }

    // Delete the entry from TripsHasLootItems
    await db.query("DELETE FROM TripsHasLootItems WHERE tripLootItemID  = ?", [tripLootItemID]);

    // Return the appropriate status code
    res.status(204).json({ message: "TripsHasLootItems deleted successfully" })
  } catch (error) {
    console.error("Error deleting TripsHasLootItems from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getTripsHasLootItems,
  getTripsHasLootItemsUpdate,
  getTripsHasLootItemsByID,
  createTripsHasLootItems,
  updateTripsHasLootItems,
  deleteTripsHasLootItems
};
