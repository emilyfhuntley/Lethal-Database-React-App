//Citation for the following tripsHasLootItemsController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns all rows of items in TripsHasLootItem
const getTripsHasLootItems = async (req, res) => {
  try {
    // Select all rows from the LootItems table
    const query = `SELECT TripsHasLootItems.tripLootItemID,
    CONCAT(Trips.tripID, ': ', Moons.name, ', ', Trips.date) AS trip,
      LootItems.name,
      TripsHasLootItems.quantity
    FROM TripsHasLootItems
    LEFT JOIN Trips ON TripsHasLootItems.tripID = Trips.tripID 
    INNER JOIN Moons ON Trips.moonID = Moons.moonID 
    LEFT JOIN LootItems ON TripsHasLootItems.lootItemID = LootItems.lootItemID
    GROUP BY TripsHasLootItems.tripLootItemID`;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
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
