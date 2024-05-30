//Citation for the following tripsController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

// Iterating over list of javascript objects https://www.geeksforgeeks.org/how-to-iterate-over-a-javascript-object/
// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");
const { getTripsHasLootItems } = require("./tripsHasLootItemsController");

// Returns all rows of trip in Trips
const getTrips = async (req, res) => {
  try {
    // Select all rows from the "Trips" table
    const query = `SELECT Trips.tripID, 
    Trips.date, 
     CASE Trips.quotaMet
     WHEN 1 THEN 'Yes'
     WHEN 0 THEN 'No'
 END AS quotaMet, 
    CONCAT(Employees.firstName, ' ', Employees.lastName) AS employee, 
    Moons.name AS moon_name, 
    Trips.weather, 
    GROUP_CONCAT(DISTINCT CONCAT(' ', LootItems.name, ' (', TripsHasLootItems.quantity, ')')) AS loot_items,
    GROUP_CONCAT(DISTINCT CONCAT(' ', Monsters.species, 
                                 CASE 
                                     WHEN TripsHasMonsters.killed = 1 THEN CONCAT(' (Killed)') 
                                     ELSE '' 
                                 END)) AS monsters
FROM Trips 
LEFT JOIN Employees ON Trips.employeeID = Employees.employeeID 
INNER JOIN Moons ON Trips.moonID = Moons.moonID 
LEFT JOIN TripsHasLootItems ON Trips.tripID = TripsHasLootItems.tripID 
LEFT JOIN LootItems ON TripsHasLootItems.lootItemID = LootItems.lootItemID
LEFT JOIN TripsHasMonsters ON Trips.tripID = TripsHasMonsters.tripID 
LEFT JOIN Monsters ON TripsHasMonsters.monsterID = Monsters.monsterID
GROUP BY Trips.tripID, 
      Trips.date, 
      Trips.quotaMet, 
      employee,
      moon_name,
      Trips.weather;`;
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching trips from the database:", error);
    res.status(500).json({ error: "Error fetching trips" });
  }
};

// Returns a single trip by their unique ID from Trips
const getTripByID = async (req, res) => {
  try {
    const tripID = req.params.id;
    const query = "SELECT * FROM Trips WHERE tripID = ?";
    const [result] = await db.query(query, [tripID]);
    // Check if trip was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Trip not found" });
    }
    const trip = result[0];
    res.json(trip);
  } catch (error) {
    console.error("Error fetching trip from the database:", error);
    res.status(500).json({ error: "Error fetching trip" });
  }
};

// Returns status of creation of new trip in Trips
const createTrip = async (req, res) => {
  const { date, quotaMet, weather, moonID, employeeID, lootItems, monsters } = req.body;

  try {
    // Query for insterting new trips
    const tripQuery = "INSERT INTO Trips (date, quotaMet, weather, moonID, employeeID) VALUES (?, ?, ?, ?, ?)";

    // Disable Foreign Key Checks temporarily to allow for NULL employee to be set
    //await db.query("SET FOREIGN_KEY_CHECKS=0;");
    console.log('employeeID:', employeeID);
    // Insert the new trip into database, store response in tripResponse
    const [tripResponse] = await db.query(tripQuery, [
        date, 
        quotaMet, 
        weather, 
        moonID, 
        employeeID
      ]);

    // Re-enable foreign key checks
    //await db.query("SET FOREIGN_KEY_CHECKS=1");

    // Extract trip ID from newly created trip response
    const tripID = tripResponse.insertId;

    // Handling for updating M:N intersection table TripsHasLootItems 
    // Query for inserting new TripsHasLootItems entry
    const lootItemsQuery = "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";
    
    // Iterate through list of lootItems passed in by user when filling out form
    for (const item of lootItems) {
     // Insert each loot item with its quantity into TripsHasLootItems
      await db.query(lootItemsQuery, 
        [ tripID, 
          item.lootItemID, 
          item.quantity
        ]);
    }

    // Handling for updating M:N intersection table TripsHasMonsters
    // Query for inserting new TripsHasMonsters entry
    const monstersQuery = "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";
    // Iterate through list of monsters passed in by user when filling out form
    for (const monster of monsters) {
      // Insert each monster with its killed status into TripsHasMonsters
      await db.query(monstersQuery, [
        tripID, 
        monster.monsterID, 
        monster.killed])
    }

    res.status(201).json(tripResponse);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating trip:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating trip" });
  }
};

const updateTrip = async (req, res) => {
  // Get the trip ID
  const tripID = req.params.id;
  // Get the trip object
  const newTrip = req.body;

  try {
    // Query Trips table for passed in update tripID and return contents of that row into data
    const [data] = await db.query("SELECT * FROM Trips WHERE tripID = ?", [
      tripID,
    ]);

    // Set existing trip attributes 
    const oldTrip = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newTrip, oldTrip)) {
      // Sets query to be used to update Trips table based on values passed in by the user
      const tripsQuery =
        "UPDATE Trips SET date=?, quotaMet=?, weather=?, moonID=?, employeeID=? WHERE tripID = ?";
        console.log('newTrip:', newTrip);
      
      // Homeoworld is NULL-able FK in bsg_people, has to be valid INT FK ID or NULL
      const employee = newTrip.employeeID === "" ? null : newTrip.employeeID;
        
      const tripsValues = [
        newTrip.date,
        newTrip.quotaMet,
        newTrip.weather,
        newTrip.moonID,
        employee,
        tripID
      ];

     // Retrieve tripLootItemID for each loot item from the TripsHasLootItems table. This is needed since this ID is not passed into the backend from the user selecting loot items on the front end.
     // Retreive all TripsHasLootItems entries for the tripID being updated and store into the list tripLootItemsData
     const [tripLootItemsData] = await db.query("SELECT tripLootItemID, lootItemID, quantity FROM TripsHasLootItems WHERE tripID = ?", [tripID]);
     // console.log('tripLootItemsData:', tripLootItemsData);
     
      // Iterate through each item in newTrip.lootItems and create a new lootItems array. For each item, check if there is a matching entry in tripLootItemsData based on lootItemID.
      // If a match is found, add the tripLootItemID from tripLootItemsData to the item. Otherwise, set tripLootItemID to null.
      // A ternary operator is used to assign tripLootItemID if a corresponding entry exists in tripLootItemsData or to null otherwise if it doesn't exist.
     const lootItems = newTrip.lootItems.map(item => {
      // The find method here is used to search if there exists an object already with the same lootItemID in the tripLootItemsData array pulled from TripsHasLootItems compared to the trips array passed in from the user form. 
      // findLootItem is either the matching object in TripsHasLootItems or it is undefined.
       const findLootItem = tripLootItemsData.find(findLootItem => findLootItem.lootItemID === item.lootItemID);
       console.log('findLootItem:', findLootItem);
       return {
         ...item, // copy of original item object
         tripLootItemID: findLootItem ? findLootItem.tripLootItemID : null, // Assign tripLootItemID if found, otherwise set to null as additional attribute for item object
       };
     });

      console.log('lootItems:', lootItems);
      console.log('oldTrip:', oldTrip);
      console.log('newTrip:', newTrip);

      // Identify loot items to delete
      // Store the lootItemIDs passed by the user when filling out the update form. If the user unchecked an item, that means it won't be included in this list.
      const newLootItemIDs = newTrip.lootItems.map(item => item.lootItemID);
      // Creates a new array that looks through all the objects in tripLootItemsData array and then filters out objects that have matching lootItemID in the neweLootItemIDs array.
      // IDs included in this array will be deleted from TripsHasLootItems if it's currently present for that trip. 
      const lootItemsToDelete = tripLootItemsData.filter(findLootItem => !newLootItemIDs.includes(findLootItem.lootItemID));

      // Delete unselected loot items by iterating through the array containing the lootItems objects and their IDs of lootItems to delete
      for (const item of lootItemsToDelete) {
        const tripsHasLootItemsQuery = "DELETE FROM TripsHasLootItems WHERE tripLootItemID = ?"
        // Perform deletion for unselected lootItems from user form
        await db.query(tripsHasLootItemsQuery, [item.tripLootItemID]);
      }

      // Iterate through lootItems array objects passed in from user form to update
      for (const item of lootItems) {
        // Values used for INSERT/UPDATE queries below
        const lootItemsValues = [
          tripID,
          item.lootItemID,
          item.quantity,  
          item.tripLootItemID
        ];


        // Perform the update for each loot item
        // Handles the case of updating an existing entry in TripsHasLootItems - tripLootItemID is not null as set in lootItems previously
        //if (lootItemsValues[3] != null) {
          //const lootItemsQuery = "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";
          //await db.query(lootItemsQuery, lootItemsValues);
        //}
        // If the tripID and lootItemID combination was not previously added to TripsHasLootItems, create this entry in this table 
        //else {
          //const lootItemsQuery = "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";
          //await db.query(lootItemsQuery, lootItemsValues);
        //}
      //}

      // If the loot item already exists in the intersection table TripsHasLootItems, run the update query. If it doesn't run the insert query. 
      const lootItemsQuery = lootItemsValues[3] ? "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?" : "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";
      await db.query(lootItemsQuery, lootItemsValues);
      }



     // Retrieve tripMonsterID for each monster from the TripsHasMonsters table. This is needed since this ID is not passed into the backend from the user selecting monsters on the front end.
     // Retreive all TripsHasMonsters entries for the tripID being updated and store into the list tripMonstersData
     const [tripMonstersData] = await db.query("SELECT tripMonsterID, monsterID, killed FROM TripsHasMonsters WHERE tripID = ?", [tripID]);
     //console.log('tripMonstersData:', tripMonstersData);
     
      // Iterate through each monster in newTrip.monsters and create a new monsters array. For each item, check if there is a matching entry in tripMonstersData based on monsterID.
      // If a match is found, add the tripMonsterID from tripMonstersData to monster. Otherwise, set tripMonsterID to null.
      // A ternary operator is used to assign tripMonsterID if a corresponding entry exists in tripMonstersData or to null otherwise if it doesn't exist.
     const monsters = newTrip.monsters.map(monster => {
      // The find method here is used to search if there exists an object already with the same monsterID in the tripMonstersData array pulled from TripsHasMonsters compared to the trips array passed in from the user form. 
      // findMonster is either the matching object in TripsHasMonsters or it is undefined.
       const findMonster = tripMonstersData.find(findMonster => findMonster.monsterID === monster.monsterID);
       return {
         ...monster,
         tripMonsterID: findMonster ? findMonster.tripMonsterID : null // Assign tripMonsterID if found, otherwise set to null as additional attribute for monster object
       };
     });
      
      // Identify monsters to delete
      // Store the monsterIDs passed by the user when filling out the update form. If the user unchecked a monster, that means it won't be included in this list.
      const newMonsterIDs = newTrip.monsters.map(item => item.monsterID);
      // Creates a new array that looks through all the objects in tripMonstersData array and then filters out objects that have matching monsterID in the newMonsterIDs array.
      // IDs included in this array will be deleted from TripsHasMonsters if it's currently present for that trip. 
      const monstersToDelete = tripMonstersData.filter(findMonster => !newMonsterIDs.includes(findMonster.monsterID));

      // Delete unselected monsters by iterating through the array containing the monsters objects and their IDs of monsters to delete
      for (const monster of monstersToDelete) {
        const tripsHasMonstersQuery = "DELETE FROM TripsHasMonsters WHERE tripMonsterID = ?"
        // Perform deletion for unselected lootItems from user form
        await db.query(tripsHasMonstersQuery, [monster.tripMonsterID]);
      }

      // Iterate through monsters array objects passed in from user form to update
      for (const monster of monsters) {
        //const lootItemsQuery = "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";
        
        // Values used for INSERT/UPDATE queries below
        const monstersValues = [
          tripID,
          monster.monsterID,
          monster.killed,  
          monster.tripMonsterID,
        ];

        //console.log('monstersValues:', monstersValues);
        //console.log('tripMonsterID:', monstersValues[3]);
        // Perform the update for each monster
        // Handles the case of updating an existing entry in TripsHasMonsters - tripMonserID is not null as set in monsters previously
        //if (monstersValues[3] != null) {
         //const monstersQuery = "UPDATE TripsHasMonsters SET tripID=?, monsterID=?, killed=? WHERE tripMonsterID = ?";
          //await db.query(monstersQuery, monstersValues);
        //} 
        // If the tripID and monsterID combination was not previously added to TripsHasMonsters, create this entry in this table 
        //else {
          //const monstersQuery = "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";
          //await db.query(monstersQuery, monstersValues);
        //}
      //}

      
      // If the loot item already exists in the intersection table TripsHasLootItems, run the update query. If it doesn't run the insert query. 
        const monstersQuery = monstersValues[3] ? "UPDATE TripsHasMonsters SET tripID=?, monsterID=?, killed=? WHERE tripMonsterID = ?" : "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";
        await db.query(monstersQuery, monstersValues);
      }

      console.log('LootItemsValues:', lootItems)
      // Perform the update
      await db.query(tripsQuery, tripsValues);
      //await db.query(lootItemsQuery, lootItemsValues);
      // Inform client of success and return 
      return res.json({ message: "Trip updated successfully." });
    }

    res.json({ message: "Trip details are the same, no update" });
  } catch (error) {
    console.log("Error updating Trip", error);
    res
      .status(500)
      .json({ error: `Error updating the trip with id ${tripID}` });
  }
};

// Endpoint to delete a trip from the database
const deleteTrip= async (req, res) => {
  console.log("Deleting trip with id:", req.params.id);
  const tripID = req.params.id;

  try {
    // Ensure the trip exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM Trips WHERE tripID = ?",
      [tripID]
    );

    // If the trip doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Trip not found");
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

    // Delete the moon from Moons
    await db.query("DELETE FROM Trips WHERE tripID  = ?", [tripID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Trip deleted successfully" })
  } catch (error) {
    console.error("Error deleting trip from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getTrips,
  getTripByID,
  createTrip,
  updateTrip,
  deleteTrip
};