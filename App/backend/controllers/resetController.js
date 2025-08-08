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
        \`rank\` VARCHAR(50) NOT NULL,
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
    INSERT INTO Employees (firstName, lastName, \`rank\`, status)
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
    ('Airhorn', 71, 1, 'Makes Noise'),
    ('Apparatus', 80, 31, 'NULL'),
    ('Bee Hive', 150, 0, 'NULL'),
    ('Big Bolt', 32, 19, 'NULL'),
    ('Bottles', 56, 19, NULL),
    ('Brass Bell', 80, 24, 'Makes Noise'),
    ('Candy', 36, 11, 'NULL'),
    ('Cash Register', 160, 84, 'NULL'),
    ('Chemical Jug', 84, 32, 'NULL'),
    ('Clown Horn', 72, 0, 'Makes Noise'),
    ('Coffee Mug', 67, 5, 'NULL'),
    ('Comedy', 52, 11, 'NULL'),
    ('Cookie Mold Pan', 40, 16, 'NULL'),
    ('DIY-Flashbang', 28, 5, 'NULL'),
    ('Double-Barrel', 60, 16, 'Weapon'),
    ('Dust Pan', 32, 0, 'Weapon'),
    ('Easter Egg', 52, 3, 'NULL'),
    ('Egg Beater', 44, 11, 'NULL'),
    ('Fancy Lamp', 128, 21, 'NULL'),
    ('Flask', 44, 19, 'NULL'),
    ('Gift Box', 28, 19, 'NULL'),
    ('Gold Bar', 210, 77, 'NULL'),
    ('Golden Cup', 80, 16, 'NULL'),
    ('Hair Brush', 36, 11, NULL),
    ('Hair Dryer', 100, 7, NULL),
    ('Jar of Pickles', 60, 16, 'NULL'),
    ('Kitchen Knife', 35, 0, 'Weapon'),
    ('Large Axle', 56, 16, 'NULL'),
    ('Laser Pointer', 100, 0, 'NULL'),
    ('Magic 7 Ball', 72, 16, 'NULL'),
    ('Magnifying Glass', 60, 11, 'NULL'),
    ('Old Phone', 64, 5, 'NULL'),
    ('Painting', 124, 32, 'NULL'),
    ('Perfume Bottle', 104, 0, 'NULL'),
    ('Pill Bottle', 40, 0, 'NULL'),
    ('Plastic Cup', 36, 0, 'NULL'),
    ('Red Soda', 90, 7, 'NULL'),
    ('Remote', 48, 0, 'NULL'),
    ('Rubber Ducky', 100, 0, 'Makes Noise'),
    ('Steering Wheel', 32, 16, 'NULL'),
    ('Stop Sign', 52, 24, 'Weapon'),
    ('Tattered Metal Sheet', 22, 26, 'NULL'),
    ('Tea Kettle', 56, 21, 'NULL'),
    ('Teeth', 84, 0, 'NULL'),
    ('Toothpaste', 48, 0, 'NULL'),
    ('Toy Cube', 44, 0, 'NULL'),
    ('Toy Robot', 88, 21, 'NULL'),
    ('Tragedy', 52, 11, 'NULL'),
    ('V-Type Engine', 56, 16, 'NULL'),
    ('Whoopie-Cushion', 36, 0, 'Makes Noise'),
    ('Yield Sign', 36, 42, 'Weapon');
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
