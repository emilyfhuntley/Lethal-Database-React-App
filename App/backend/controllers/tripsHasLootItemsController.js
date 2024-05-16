// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns all rows of monsters in Monsters
const getTripsHasLootItems = async (req, res) => {
  try {
    // Select all rows from the "Monsters" table
    const query = `SELECT 
    TripsHasLootItems.tripLootItemID,
    CONCAT(Moons.name, ', ',Trips.date) AS Trip,
    LootItems.name AS Loot_Name,
    TripsHasLootItems.quantity
FROM Trips
INNER JOIN TripsHasLootItems ON Trips.tripID = TripsHasLootItems.tripID
INNER JOIN LootItems ON TripsHasLootItems.lootItemID = LootItems.lootItemID
INNER JOIN Moons ON Trips.moonID = Moons.moonID
ORDER BY TripsHasLootItems.tripLootItemID;`
;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching tripshaslootitems from the database:", error);
    res.status(500).json({ error: "Error fetching tripshaslootitems" });
  }
};

// Returns a single monster by their unique ID from Monsters
const getTripsHasLootItemsByID = async (req, res) => {
  try {
    const tripLootItemID = req.params.id;
    const query = "SELECT * FROM TripsHasLootItems WHERE tripLootItemID = ?";
    const [result] = await db.query(query, [tripLootItemID]);
    // Check if monster was found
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

// Returns status of creation of new monster in Monsters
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


const updateTripsHasLootItems = async (req, res) => {
  // Get the monster ID
  const tripLootItemID = req.params.id;
  // Get the monster object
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

// Endpoint to delete an monster from the database
const deleteTripsHasLootItems = async (req, res) => {
  console.log("Deleting deleteTripsHasLootItems with id:", req.params.id);
  const tripLootItemID = req.params.id;

  try {
    // Ensure the monster exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM TripsHasLootItems WHERE tripLootItemID = ?",
      [tripLootItemID]
    );

    // If the monster doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("TripsHasLootItems not found");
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
  getTripsHasLootItemsByID,
  createTripsHasLootItems,
  updateTripsHasLootItems,
  deleteTripsHasLootItems
};
