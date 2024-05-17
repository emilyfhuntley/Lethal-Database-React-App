// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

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
    GROUP_CONCAT(DISTINCT CONCAT(LootItems.name, ' (', TripsHasLootItems.quantity, ')')) AS loot_items,
    GROUP_CONCAT(DISTINCT CONCAT(Monsters.species, 
                                 CASE 
                                     WHEN TripsHasMonsters.killed = 1 THEN CONCAT(' (Killed)') 
                                     ELSE '' 
                                 END)) AS monsters
FROM Trips 
INNER JOIN Employees ON Trips.employeeID = Employees.employeeID 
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
    // Insert the new trip
    const tripQuery = "INSERT INTO Trips (date, quotaMet, weather, moonID, employeeID) VALUES (?, ?, ?, ?, ?)";

    const [tripResponse] = await db.query(tripQuery, [
        date, 
        quotaMet, 
        weather, 
        moonID, 
        employeeID
      ]);

    const tripID = tripResponse.insertId;

    // Insert each loot item with its quantity
    const lootItemsQuery = "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";
    for (const item of lootItems) {
      await db.query(lootItemsQuery, 
        [tripID, 
          item.lootItemID, 
          item.quantity
        ]);
    }

    const monstersQuery = "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";
    for (const monster of monsters) {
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
    const [data] = await db.query("SELECT * FROM Trips WHERE tripID = ?", [
      tripID,
    ]);

    const oldTrip = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newTrip, oldTrip)) {
      const tripsQuery =
        "UPDATE Trips SET date=?, quotaMet=?, weather=?, moonID=?, employeeID=? WHERE tripID = ?";
        console.log('newTrip:', newTrip);
      const tripsValues = [
        newTrip.date,
        newTrip.quotaMet,
        newTrip.weather,
        newTrip.moonID,
        newTrip.employeeID,
        tripID,
      ];

      //const lootItems = newTrip.lootItems;
     // Retrieve tripLootItemID for each loot item from the database
     const [lootItemsData] = await db.query("SELECT tripLootItemID, lootItemID, quantity FROM TripsHasLootItems WHERE tripID = ?", [tripID]);
     console.log('lootItemsData:', lootItemsData);
     const lootItems = newTrip.lootItems.map(item => {
       const dbItem = lootItemsData.find(dbItem => dbItem.lootItemID === item.lootItemID);
       return {
         ...item,
         tripLootItemID: dbItem ? dbItem.tripLootItemID : null // Assign tripLootItemID if found
       };
     });

     // Retrieve tripMonsterID for each monster from the database
     const [monstersData] = await db.query("SELECT tripMonsterID, monsterID, killed FROM TripsHasMonsters WHERE tripID = ?", [tripID]);
     console.log('monstersData:', monstersData);
     const monsters = newTrip.monsters.map(monster => {
       const dbMonster = monstersData.find(dbMonster => dbMonster.monsterID === monster.monsterID);
       return {
         ...monster,
         tripMonsterID: dbMonster ? dbMonster.tripMonsterID : null // Assign tripMonsterID if found
       };
     });
      
      console.log('lootItems:', lootItems);
      console.log('newTrip:', newTrip);
      for (const item of lootItems) {
        //const lootItemsQuery = "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";
        
        const lootItemsValues = [
          tripID,
          item.lootItemID,
          item.quantity,  
          item.tripLootItemID
        ];

        console.log('LootItemsValues:', lootItemsValues);
        console.log('tripLootItemID:', lootItemsValues[3]);
        // Perform the update for each loot item
        if (lootItemsValues[3] != null) {
          const lootItemsQuery = "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";
          await db.query(lootItemsQuery, lootItemsValues);
        } else {
          const lootItemsQuery = "INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (?, ?, ?)";
          await db.query(lootItemsQuery, lootItemsValues);
        }
        
      }
      for (const monster of monsters) {
        //const lootItemsQuery = "UPDATE TripsHasLootItems SET tripID=?, lootItemID=?, quantity=? WHERE tripLootItemID = ?";
        
        const monstersValues = [
          tripID,
          monster.monsterID,
          monster.killed,  
          monster.tripMonsterID
        ];

        console.log('monstersValues:', monstersValues);
        console.log('tripMonsterID:', monstersValues[3]);
        // Perform the update for each loot item
        if (monstersValues[3] != null) {
          const monstersQuery = "UPDATE TripsHasMonsters SET tripID=?, monsterID=?, killed=? WHERE tripMonsterID = ?";
          await db.query(monstersQuery, monstersValues);
        } else {
          const monstersQuery = "INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (?, ?, ?)";
          await db.query(monstersQuery, monstersValues);
        }
        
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
