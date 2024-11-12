//Citation for the following lootItemsController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns filtered and sorted rows of loot items in LootItems
const getLootItems = async (req, res) => {
  try {
    const { 
      sortBy = 'lootItemID',  // default sort column
      sortOrder = 'asc',      // default sort order
      name,
      value,
      weight,
      action
    } = req.query;

    // Start building the query
    let query = "SELECT * FROM LootItems WHERE 1=1";
    const queryParams = [];

    // Add filter conditions if they exist
    if (name) {
      query += " AND name LIKE ?";
      queryParams.push(`%${name}%`);
    }
    if (value) {
      query += " AND value = ?";
      queryParams.push(parseFloat(value));
    }
    if (weight) {
      query += " AND weight = ?";
      queryParams.push(parseFloat(weight));
    }
    if (action) {
      query += " AND action LIKE ?";
      queryParams.push(`%${action}%`);
    }

    // Validate sortBy to prevent SQL injection
    const allowedSortColumns = ['lootItemID', 'name', 'value', 'weight', 'action'];
    const validatedSortBy = allowedSortColumns.includes(sortBy) ? sortBy : 'lootItemID';
    
    // Validate sortOrder
    const validatedSortOrder = sortOrder.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Add sorting
    query += ` ORDER BY ${validatedSortBy} ${validatedSortOrder}`;

    // Execute the query
    const [rows] = await db.query(query, queryParams);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching loot items from the database:", error);
    res.status(500).json({ error: "Error fetching loot items" });
  }
};

// Returns a single loot item by their unique ID from LootItems
const getLootItemByID = async (req, res) => {
  try {
    const lootItemID = req.params.id;
    const query = "SELECT * FROM LootItems WHERE lootItemID = ?";
    const [result] = await db.query(query, [lootItemID]);
    // Check if loot item was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Loot Item not found" });
    }
    const lootItem = result[0];
    res.json(lootItem);
  } catch (error) {
    console.error("Error fetching loot item from the database:", error);
    res.status(500).json({ error: "Error fetching loot item" });
  }
};

// Returns status of creation of new loot item in LootItems
const createLootItem = async (req, res) => {
  try {
    const { name, value, weight, action } = req.body;
    const query =
      "INSERT INTO LootItems (name, value, weight, action) VALUES (?, ?, ?, ?)";

    const response = await db.query(query, [
      name,
      value,
      weight,
      action,
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating loot item:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating loot item" });
  }
};


const updateLootItem = async (req, res) => {
  // Get the loot item ID
  const lootItemID = req.params.id;
  // Get the loot item object
  const newLootItem = req.body;

  try {
    const [data] = await db.query("SELECT * FROM LootItems WHERE lootItemID = ?", [
      lootItemID,
    ]);

    const oldLootItem = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newLootItem, oldLootItem)) {
      const query =
        "UPDATE LootItems SET name=?, value=?, weight=?, action=? WHERE lootItemID = ?";

      const values = [
        newLootItem.name,
        newLootItem.value,
        newLootItem.weight,
        newLootItem.action,
        lootItemID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "Loot Item updated successfully." });
    }

    res.json({ message: "Loot Item details are the same, no update" });
  } catch (error) {
    console.log("Error updating Loot Item", error);
    res
      .status(500)
      .json({ error: `Error updating the loot item with id ${lootItemID}` });
  }
};

// Endpoint to delete an loot item from the database
const deleteLootItem = async (req, res) => {
  console.log("Deleting loot item with id:", req.params.id);
  const lootItemID = req.params.id;

  try {
    // Ensure the loot item exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM LootItems WHERE lootItemID = ?",
      [lootItemID]
    );

    // If the loot item doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Loot Item not found");
    }

    // Delete the loot item from LootItems
    await db.query("DELETE FROM LootItems WHERE lootItemID  = ?", [lootItemID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Loot Item deleted successfully" })
  } catch (error) {
    console.error("Error deleting loot item from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getLootItems,
  getLootItemByID,
  createLootItem,
  updateLootItem,
  deleteLootItem
};
