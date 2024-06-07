-- Project Group 27
-- Members: Fadi Othman and Emily Huntley
-- Project Title: Lethal Database
-- Assignment: Step 2 (Draft)
-- Idea source: The major themes of this database are inspired by the video game
--              Lethal Company by Zeekerss, retrieved 5/8/2024 and found here: 
--              https://store.steampowered.com/app/1966720/Lethal_Company/

-- Disable commits and foreign key checks
SET FOREIGN_KEY_CHECKS=0;
SET AUTOCOMMIT = 0;

-- Drop tables to avoid import errors
DROP TABLE IF EXISTS Trips;
DROP TABLE IF EXISTS Monsters;
DROP TABLE IF EXISTS LootItems;
DROP TABLE IF EXISTS Moons;
DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS TripsHasLootItems;
DROP TABLE IF EXISTS TripsHasMonsters;

-- Create Employees table
CREATE TABLE Employees (
    employeeID INT NOT NULL AUTO_INCREMENT,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    rank VARCHAR(50) NOT NULL,
    status TINYINT(1) NOT NULL,
    PRIMARY KEY (employeeID)
);

-- Create Moons table
CREATE TABLE Moons (
    moonID INT NOT NULL AUTO_INCREMENT, 
    name VARCHAR(50) NOT NULL,
    visitCost INT NOT NULL,
    riskLevel VARCHAR(50) NOT NULL,
    PRIMARY KEY (moonID)
);

-- Create Trips table
CREATE TABLE Trips (
    tripID INT NOT NULL AUTO_INCREMENT,
    date DATE NOT NULL,
    quotaMet TINYINT(1) NOT NULL,
    weather VARCHAR(50) NOT NULL,
    moonID INT,
    employeeID INT NULL,
    PRIMARY KEY (tripID),
    FOREIGN KEY (moonID) REFERENCES Moons(moonID),
    FOREIGN KEY (employeeID)  REFERENCES Employees(employeeID) ON DELETE SET NULL
);

-- Create LootItems table
CREATE TABLE LootItems (
    lootItemID INT NOT NULL AUTO_INCREMENT, 
    name VARCHAR(50) NOT NULL,
    value INT NOT NULL,
    weight INT NOT NULL,
    action VARCHAR(50) DEFAULT NULL,
    PRIMARY KEY (lootItemID)
);

-- Create Monsters table
CREATE TABLE Monsters (
    monsterID INT NOT NULL AUTO_INCREMENT, 
    species VARCHAR(50) NOT NULL,
    killable TINYINT(1) NOT NULL, 
    location VARCHAR(50) NOT NULL,
    hostile TINYINT(1) NOT NULL,
    PRIMARY KEY (monsterID)
);

-- Create intersection table for Trips and LootItems
CREATE TABLE TripsHasLootItems (
    tripLootItemID INT AUTO_INCREMENT UNIQUE NOT NULL,
    tripID INT, 
    lootItemID INT,
    quantity INT NOT NULL,
    PRIMARY KEY (tripLootItemID),
    FOREIGN KEY (tripID) REFERENCES Trips(tripID) ON DELETE CASCADE,
    FOREIGN KEY (lootItemID) REFERENCES LootItems(lootItemID) ON DELETE CASCADE
);

-- Create intersection table for Trips and Monsters
CREATE TABLE TripsHasMonsters (
    tripMonsterID INT AUTO_INCREMENT UNIQUE NOT NULL,
    tripID INT, 
    monsterID INT, 
    killed TINYINT(1) NOT NULL,
    PRIMARY KEY (tripMonsterID),
    FOREIGN KEY (tripID) REFERENCES Trips(tripID) ON DELETE CASCADE,
    FOREIGN KEY (monsterID) REFERENCES Monsters(monsterID) ON DELETE CASCADE
);

-- Insert sample Employees data
INSERT INTO Employees (firstName, lastName, rank, status)
VALUES
('Sigurd', 'Davis', 'Boss', 1),
('Richard', 'Smith', 'Leader', 0),
('Desmond', 'James', 'Intern', 1),
('Jess', 'Thompson', 'Employee', 1),
('Ava', 'Patel', 'Employee', 1);

-- Insert sample Moons data
-- Sample data is based on the following, retrieved 5/8/2024:
-- https://lethal-company.fandom.com/wiki/Moons
INSERT INTO Moons (name, visitCost, riskLevel)
VALUES
('Experimentation', 0, 'B'),
('Assurance', 0, 'D'),
('Vow', 0, 'C'),
('Dine', 600, 'S'),
('Titan', 700, 'S+');

-- Insert sample Trips data
INSERT INTO Trips (date, quotaMet, weather, moonID, employeeID) 
VALUES 
('2018-09-27', 1, 'foggy', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Vow'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Desmond' AND Employees.lastName = 'James') ),
('2019-01-03', 1, 'clear', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Experimentation'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Ava' AND Employees.lastName = 'Patel') ),
('2019-02-21', 1, 'rainy', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Assurance'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Richard' AND Employees.lastName = 'Smith') ),
('2020-05-27', 0, 'eclipsed', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Dine'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Richard' AND Employees.lastName = 'Smith') ),
('2020-06-19', 0, 'clear', (SELECT Moons.moonID FROM Moons WHERE Moons.name = 'Vow'), (SELECT Employees.employeeID FROM Employees WHERE Employees.firstName = 'Sigurd' AND Employees.lastName = 'Davis') );

-- Insert sample Monsters data
-- Sample data is based on the following, retrieved 5/8/2024:
-- https://lethal-company.fandom.com/wiki/Bestiary 
INSERT INTO Monsters(species, killable, location, hostile)
VALUES
('Bracken', 1, 'Indoor', 1),
('Eyeless Dog', 1, 'Outdoor', 1),
('Coil-Head', 0, 'Indoor', 1),
('Forest Keeper', 0, 'Outdoor', 1),
('Earth Leviathan', 0, 'Outdoor', 1),
('Hoarding Bug', 1, 'Indoor', 0);

-- Insert sample LootItems data
-- Sample data is based on the following, retrieved 5/8/2024:
-- https://lethal-company.fandom.com/wiki/Scrap 
INSERT INTO LootItems (name, value, weight, action)
VALUES 
('Airhorn', 60, 1, 'Makes Noise'),
('Bottles', 50, 19, NULL),
('Stop Sign', 42, 24, 'Weapon'),
('Hair Brush', 25, 11, NULL),
('Shotgun', 40, 16, 'Weapon');

-- Insert sample Trips/LootItems connection data
INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity)
VALUES 
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 1), 3),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 2), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 2), 1),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 1), 2),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 2), 2),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 4), (SELECT LootItems.lootItemID FROM LootItems WHERE LootItems.lootItemID = 3), 1);

-- Insert sample Trips/Monsters connection data
INSERT INTO TripsHasMonsters (tripID, monsterID, killed)
VALUES 
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 1), 0),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 1), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 4), 0),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 2), 1),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 3), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 1), 1),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 4), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 3), 0),
((SELECT Trips.tripID FROM Trips WHERE Trips.tripID = 5), (SELECT Monsters.monsterID FROM Monsters WHERE Monsters.monsterID = 6), 1);

-- Reenable commits and foreign key checks
SET FOREIGN_KEY_CHECKS=1;
COMMIT;