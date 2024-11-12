//Citation for the following resetController.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

const db = require("../database/config");
require("dotenv").config();

const resetDatabase = async (req, res) => {
  try {
    console.log("Starting database reset");

    // Disable foreign key checks
    await db.query("SET FOREIGN_KEY_CHECKS=0;");
    await db.query("START TRANSACTION;");

    //  Drop tables to avoid import errors
    await db.query("DROP TABLE IF EXISTS Trips;");
    await db.query("DROP TABLE IF EXISTS Monsters");
    await db.query("DROP TABLE IF EXISTS LootItems");
    await db.query("DROP TABLE IF EXISTS Moons");
    await db.query("DROP TABLE IF EXISTS Employees");
    await db.query("DROP TABLE IF EXISTS TripsHasLootItems");
    await db.query("DROP TABLE IF EXISTS TripsHasMonsters");

    // Create Employees table
    await db.query(`
    CREATE TABLE Employees (
        employeeID INT NOT NULL AUTO_INCREMENT,
        firstName VARCHAR(50) NOT NULL,
        lastName VARCHAR(50) NOT NULL,
        rank VARCHAR(50) NOT NULL,
        status TINYINT(1) NOT NULL,
        PRIMARY KEY (employeeID)
    )
    `);

    // Create Moons table
    await db.query(`
    CREATE TABLE Moons (
        moonID INT NOT NULL AUTO_INCREMENT, 
        name VARCHAR(50),
        visitCost INT NOT NULL,
        riskLevel VARCHAR(50) NOT NULL,
        PRIMARY KEY (moonID)
    )
    `);

    // Create Trips table
    await db.query(`
    CREATE TABLE Trips (
        tripID INT NOT NULL AUTO_INCREMENT,
        date DATE NOT NULL,
        quotaMet TINYINT(1) NOT NULL,
        weather VARCHAR(50) NOT NULL,
        moonID INT,
        employeeID INT,
        PRIMARY KEY (tripID),
        FOREIGN KEY (moonID) REFERENCES Moons(moonID),
        FOREIGN KEY (employeeID)  REFERENCES Employees(employeeID) ON DELETE SET NULL
    )
    `);

    // Create LootItems table
    await db.query(`
    CREATE TABLE LootItems (
        lootItemID INT NOT NULL AUTO_INCREMENT, 
        name VARCHAR(50) NOT NULL,
        value INT NOT NULL,
        weight INT NOT NULL,
        action VARCHAR(50) DEFAULT NULL,
        PRIMARY KEY (lootItemID)
    )
    `);

    // Create Monsters table
    await db.query(`
    CREATE TABLE Monsters (
        monsterID INT NOT NULL AUTO_INCREMENT, 
        species VARCHAR(50) NOT NULL,
        killable TINYINT(1) NOT NULL, 
        location VARCHAR(50) NOT NULL,
        hostile TINYINT(1) NOT NULL,
        PRIMARY KEY (monsterID)
    )
    `);

    // Create TripsHasLootItems table
    await db.query(`
    CREATE TABLE TripsHasLootItems (
        tripLootItemID INT AUTO_INCREMENT UNIQUE NOT NULL,
        tripID INT, 
        lootItemID INT,
        quantity INT NOT NULL,
        PRIMARY KEY (tripLootItemID),
        FOREIGN KEY (tripID) REFERENCES Trips(tripID) ON DELETE CASCADE,
        FOREIGN KEY (lootItemID) REFERENCES LootItems(lootItemID) ON DELETE CASCADE
    )
    `);

    // Create TripsHasMonsters table
    await db.query(`
    CREATE TABLE TripsHasMonsters (
        tripMonsterID INT AUTO_INCREMENT UNIQUE NOT NULL,
        tripID INT, 
        monsterID INT, 
        killed TINYINT(1) NOT NULL,
        PRIMARY KEY (tripMonsterID),
        FOREIGN KEY (tripID) REFERENCES Trips(tripID) ON DELETE CASCADE,
        FOREIGN KEY (monsterID) REFERENCES Monsters(monsterID) ON DELETE CASCADE
    )
    `);

    // Insert sample data into Employees
    await db.query(`
    INSERT INTO Employees (firstName, lastName, rank, status)
    VALUES
    ('Sigurd', 'Davis', 'Boss', 1),
    ('Richard', 'Smith', 'Leader', 0),
    ('Desmond', 'James', 'Intern', 1),
    ('Jess', 'Thompson', 'Employee', 1),
    ('Ava', 'Patel', 'Employee', 1);
    `);

    // Insert sample data into Moons
    await db.query(`
    INSERT INTO Moons (name, visitCost, riskLevel)
    VALUES
    ('Experimentation', 0, 'B'),
    ('Assurance', 0, 'D'),
    ('Vow', 0, 'C'),
    ('Offense', 0, 'B'),
    ('March', 0, 'B'),
    ('Adamance', 0, 'B'),
    ('Rend', 550, 'A'),
    ('Dine', 600, 'S'),
    ('Titan', 700, 'S+'),
    ('Artifice', 1500, 'S++'),
    ('Embrion', 150, 'S');
    `);

    // Insert sample data into Trips
    await db.query(`
    INSERT INTO Trips (date, quotaMet, weather, moonID, employeeID) VALUES 
    ('2018-09-27', 1, 'foggy', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Vow'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Desmond' AND Employees.lastName = 'James') ),
    ('2019-01-03', 1, 'clear', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Experimentation'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Ava' AND Employees.lastName = 'Patel') ),
    ('2019-02-21', 1, 'rainy', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Assurance'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Richard' AND Employees.lastName = 'Smith') ),
     ('2020-05-27', 0, 'eclipsed', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Dine'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Richard' AND Employees.lastName = 'Smith') ),
    ('2020-06-19', 0, 'clear', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Vow'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Sigurd' AND Employees.lastName = 'Davis') );
    `);

    // Insert sample data into Monsters
    await db.query(`
    INSERT INTO Monsters(species, killable, location, hostile)
    VALUES
    ('Baboon Hawk', 1, 'Indoor', 0),
    ('Bracken', 1, 'Indoor', 1),
    ('Bunker Spider', 1, 'Indoor', 1),
    ('Butler', 1, 'Indoor', 1),
    ('Coil-Head', 0, 'Indoor', 1),
    ('Earth Leviathan', 0, 'Outdoor', 1),
    ('Eyeless Dog', 1, 'Outdoor', 1),
    ('Forest Keeper', 0, 'Outdoor', 1),
    ('Ghost Girl', 0, 'Indoor', 1),
    ('Hoarding Bug', 1, 'Indoor', 0),
    ('Hygrodere', 0, 'Indoor', 1),
    ('Jester', 0, 'Indoor', 1),
    ('Masked', 1, 'Indoor', 1),
    ('Nutcracker', 1, 'Indoor', 1),
    ('Old Bird', 0, 'Indoor', 1),
    ('Snare Flea', 1, 'Indoor', 0),
    ('Spore Lizzard', 0, 'Indoor', 1),
    ('Thumper', 1, 'Indoor', 1);
    `);

    // Insert sample data into LootItems
    await db.query(`
    INSERT INTO LootItems (name, value, weight, action)
    VALUES 
    ('Airhorn', 60, 1, 'Makes Noise'),
    ('Apparatus', 80, 31, 'Makes Noise'),
    ('Bee Hive', 90, 0, 'Makes Noise'),
    ('Big Bolt', 26, 19, 'Makes Noise'),
    ('Bottles', 50, 19, NULL),


    
    ('Brass Bell', 60, 1, 'Makes Noise'),
    ('Candy', 60, 1, 'Makes Noise'),
    ('Cash Register', 60, 1, 'Makes Noise'),
    ('Chemical Jug', 60, 1, 'Makes Noise'),
    ('Clown Horn', 60, 1, 'Makes Noise'),
    ('Coffee Mug', 60, 1, 'Makes Noise'),
    ('Comedy', 60, 1, 'Makes Noise'),
    ('Cookie Mold Pan', 60, 1, 'Makes Noise'),
    ('DIY-Flashbang', 60, 1, 'Makes Noise'),
    ('Double-Barrel', 40, 16, 'Weapon'),
    ('Dust Pan', 40, 16, 'Weapon'),
    ('Easter Egg', 60, 1, 'Makes Noise'),
    ('Egg Beater', 60, 1, 'Makes Noise'),
    ('Fancy Lamp', 60, 1, 'Makes Noise'),
    ('Flask', 60, 1, 'Makes Noise'),
    ('Gift Box', 60, 1, 'Makes Noise'),
    ('Gold Bar', 60, 1, 'Makes Noise'),
    ('Golden Cup', 60, 1, 'Makes Noise'),
    ('Hair Brush', 25, 11, NULL),
    ('Hair Dryer', 25, 11, NULL),
    ('Jar of Pickles', 60, 1, 'Makes Noise'),
    ('Kitchen Knife', 60, 1, 'Makes Noise'),
    ('Large Axle', 60, 1, 'Makes Noise'),
    ('Laser Pointer', 60, 1, 'Makes Noise'),
    ('Magic 7 Ball', 60, 1, 'Makes Noise'),
    ('Magnifying Glass', 60, 1, 'Makes Noise'),
    ('Old Phone', 60, 1, 'Makes Noise'),
    ('Painting', 60, 1, 'Makes Noise'),
    ('Perfume Bottle', 60, 1, 'Makes Noise'),
    ('Pill Bottle', 60, 1, 'Makes Noise'),
    ('Plastic Bottle', 60, 1, 'Makes Noise'),
    ('Red Soda', 60, 1, 'Makes Noise'),
    ('Remote', 60, 1, 'Makes Noise'),
    ('Ring', 60, 1, 'Makes Noise'),
    ('Robot Toy', 60, 1, 'Makes Noise'),
    ('Rubber Ducky', 60, 1, 'Makes Noise'),
    ('Steering Wheel', 60, 1, 'Makes Noise'),
    ('Stop Sign', 42, 24, 'Weapon'),
    ('Tattered Metal Sheet', 60, 1, 'Makes Noise'),
    ('Tea Kettle', 60, 1, 'Makes Noise'),
    ('Teeth', 60, 1, 'Makes Noise'),
    ('Toothpaste', 60, 1, 'Makes Noise'),
    ('Toy Cube', 60, 1, 'Makes Noise'),
    ('Tragedy', 60, 1, 'Makes Noise'),
    ('V-Type Engine', 60, 1, 'Makes Noise'),
    ('Whoopie-Cushion', 60, 1, 'Makes Noise'),
    ('Yield Sign', 60, 1, 'Makes Noise');
    `);

    // Insert sample data into TripsHasLootItems
    await db.query(`
    INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity)
    VALUES 
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 1), 3),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 2), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 2), 1),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 1), 2),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 2), 2),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 4), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 3), 1);
    `);

    // Insert sample data into TripsHasMonsters
    await db.query(`
    INSERT INTO TripsHasMonsters (tripID, monsterID, killed)
    VALUES 
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 1), 0),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 4), 0),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 2), 1),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 1), 1),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 4), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 3), 0),
    ((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 5), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 6), 1);
    `);

    // Re-enable foreign key checks
    await db.query("SET FOREIGN_KEY_CHECKS=1");

    // Commit the transaction
    await db.query("COMMIT");

    console.log("Database reset successfully");
    res.status(200).json({ message: "Database reset successfully" });
  } catch (error) {
    console.error("Error resetting database:", error);
    res.status(500).json({ error: "Error resetting database", details: error.message });
  }
};

module.exports = { resetDatabase };
