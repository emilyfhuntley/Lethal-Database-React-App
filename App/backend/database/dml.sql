-- These are some Database Manipulation queries for a partially implemented Project Website 
-- using the bsg database.
-- Your submission should contain ALL the queries required to implement ALL the
-- functionalities listed in the Project Specs.


---------------------------------
-- Employees 
---------------------------------

-- get all employees and their data for List Employee page
SELECT employeeID, firstName, lastName, rank, status FROM Employees;

-- get a single employee's data for the Update Employee form
SELECT employeeID, firstName, lastName, rank, status FROM Employees WHERE employeeID = :employeeID_selected_from_employees_page;

-- add a new employee
INSERT INTO Employees (firstName, lastName, rank, status) VALUES (:firstNameInput, :lastNameInput, :rankInput, :statusInput );

-- update an employee's data based on submission of the update employee form
UPDATE Employees SET firstName = :firstNameInput, lastName = :lastNameInput, rank = :rankInput, status = :statusInput WHERE employeeID = :employeeID_from_the_update_form;

-- delete a employee
DELETE FROM Employees WHERE employeeID = :employeeID_selected_from_employees_page;


---------------------------------
-- Trips
---------------------------------

-- get all Moon IDs and Names to populate the Moon dropdown
SELECT moonID, name from Moons;

-- get all employee IDs and Names to populate the Employee dropdown

-- get all trip IDs for list Trips page
SELECT Trips.tripID, 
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
      Trips.weather;


-- get a single trip's data for the Update Trip form
SELECT Trips.tripID, Trips.date, Trips.quotaMet, CONCAT(Employees.firstName, ' ', Employees.lastName) AS employee, Moons.name AS moon, weather FROM  Trips 
    INNER JOIN Moons ON Trips.moonID = Moons.moonID 
    INNER JOIN Employees ON Trips.employeeID = Employees.employeeID
WHERE 
    Employees.employeeID = :employeeID_selected_from_employees_page AND Trips.tripID = :tripID_selected_from_trips_page;

-- add a new trip
INSERT INTO Trips (date, quotaMet, weather, moonID, employeeID) VALUES (:dateInput, :quotaMetInput, :weatherInput, :moonInput, :employeeIDInput);

-- update a trip's data based on submission of the update trip form
UPDATE Trips SET date = :dateInput, quotaMet = :quotaMetInput, employeeID = :employeeID_selected_from_dropdown,  moonID = :moonID_selected_from_dropdown, weather = :weatherInput, WHERE tripID = :tripID_from_the_update_form;

-- delete a trip
DELETE FROM Trips WHERE tripID = :tripID_selected_from_trips_page;

---------------------------------
--LootItems
---------------------------------

-- get all Loot Items data for list Loot Item page
SELECT lootItemID, name, value, weight, action FROM LootItems;

-- get a single loot item's data for the Update Loot Item form
SELECT lootItemID, name, value, weight, action FROM LootItems WHERE lootItemID = :lootItemID_selected_from_loot_items_page;

-- add a new loot item
INSERT INTO LootItems (name, value, weight, action) VALUES (:nameInput, :valueInput, :weightInput, :actionInput);

-- update a loot item's data based on submission of the update loot item form
UPDATE LootItems SET name = :nameInput, value = :valueInput, weight = weightInput, action = :actionInput WHERE lootItemID = :lootItemID_selected_from_loot_items_page;

-- delete a loot item
DELETE FROM LootItems WHERE lootItemID = :lootItemID_selected_from_loot_items_page;

---------------------------------
-- Monsters
---------------------------------


-- get all Monsters data for list Monsters page
SELECT monsterID, species,
    CASE killable
        WHEN 1 THEN 'Yes'
        WHEN 0 THEN 'No'
    END AS killable, 
    location,  
    CASE hostile
        WHEN 1 THEN 'Yes'
        WHEN 0 THEN 'No'
    END AS hostile FROM Monsters;

-- get a single monster's data for the Update Monster form
SELECT monsterID, species, killable, location, hostile FROM Monsters WHERE monsterID = :monsterID_selected_from_monsters_page;

-- add a new monster
INSERT INTO Monsters (species, killable, location, hostile) VALUES (:speciesInput, :killableInput, :locationInput, :hostileInput);

-- update a monster's data based on submission of the update monsters form
UPDATE Monsters SET species = :speciesInput, killable = :killableInput, location = :locationInput, hostile = :hostileInput WHERE monsterID = :monsterID_selected_from_monsters_page;

-- delete a monster
DELETE FROM Monsters WHERE monsterID = :monsterID_selected_from_monsters_page;

---------------------------------
-- Moons
---------------------------------

-- get all Moons data for list Moons page
SELECT moonID, name, visitCost, riskLevel FROM Moons;

-- get a single moon's data for the Update Moons form
SELECT moonID, name, visitCost, riskLevel FROM Moons WHERE moonID = :moon_selected_from_moons_page;

-- add a new moon
INSERT INTO Moons (name, visitCost, riskLevel) VALUES (:nameInput, :visitCostInput, :riskLevelInput);

-- Update a moon's data based on submission of the update moons form
UPDATE Moons SET name = :nameInput, visitCost = :visitCostInput, riskLevel = :riskLevelInput WHERE moonID = :moonID_selected_from_moons_page; 

-- delete a moon
DELETE FROM Moons WHERE moonID = :moonID_selected_from_moons_page;


---------------------------------
-- TripsHasLootItems
---------------------------------

-- get all data for TripsHasLootItems
SELECT tripLootItemID, tripID, lootItemID, quantity FROM TripsHasLootItems;

-- M-to-M intersection table example usage
SELECT 
    TripsHasLootItems.tripLootItemID,
    CONCAT(Moons.name, ', ',Trips.date) AS Trip,
    LootItems.name AS 'Loot Name',
    TripsHasLootItems.quantity
FROM Trips
INNER JOIN TripsHasLootItems ON Trips.tripID = TripsHasLootItems.tripID
INNER JOIN LootItems ON TripsHasLootItems.lootItemID = LootItems.lootItemID
INNER JOIN Moons ON Trips.moonID = Moons.moonID
ORDER BY TripsHasLootItems.tripLootItemID;

-- get a single TripsHasLootItems data for the update TripsHasLootItems form
SELECT tripLootItemID, tripID, lootItemID, quantity FROM TripsHasLootItems WHERE tripLootItemID = :tripLootItemID_selected_from_browse_TripsHasLootItems_page;

-- associate a loot item with a trip (M-to-M relationship addition)
INSERT INTO TripsHasLootItems (tripID, lootItemID, quantity) VALUES (:tripIDnput, :lootItemIDInput, :quantityInput);

-- update a TripsHasLootItems entry based on submission of the update TripsHasLootItems form
UPDATE TripsHasLootItems SET tripID = :tripIDInput, lootItemID = :lootItemIDInput, quantity = :quantityInput WHERE tripLootItemID = :tripLootItemID_input;

-- disassociate a loot item from a trip (M-to-M relationship deletion)
DELETE FROM TripsHasLootItems WHERE tripLootItemID = :tripLootItemID_selected_from_browse_TripsHasLootItems_page;

---------------------------------
-- TripsHasMonsters
---------------------------------

-- get all data for TripsHasMonsters
SELECT tripMonsterID, tripID, monsterID, killed FROM TripsHasMonsters;

-- M-to-M intersection table example usage
SELECT
    TripsHasMonsters.tripMonsterID,
    CONCAT(Moons.name, ', ', Trips.date) AS trip,
    Monsters.species AS 'Monster Species',
    CASE TripsHasMonsters.killed
        WHEN 1 THEN 'Yes'
        WHEN 0 THEN 'No'
    END AS killed
FROM TripsHasMonsters
INNER JOIN Monsters ON Monsters.monsterID = TripsHasMonsters.monsterID
INNER JOIN Trips on Trips.tripID = TripsHasMonsters.tripID
INNER JOIN Moons ON Trips.moonID = Moons.moonID;


-- get a single TripsHasMonsters data for the update TripsHasMonsters form
SELECT tripMonsterID, tripID, monsterID, killed FROM TripsHasMonsters WHERE tripMonsterID = :tripMonsterID_selected_from_browse_TripsHasMonsters_page;

-- associate a monster with a trip (M-to-M relationship addition)
INSERT INTO TripsHasMonsters (tripID, monsterID, killed) VALUES (:tripIDInput, :monsterIDInput, :killedInput);

-- update a TripsHasMonsters entry based on submission of the update TripsHasMonsters form
UPDATE TripsHasMonsters SET tripID = :tripIDInput, monsterID = :monsterIDInput, killed = :killedInput WHERE tripMonsterID = :tripMonsterID_input;

-- disassociate a monster from a trip (M-to-M relationship addition)
DELETE FROM TripsHasMonsters WHERE tripMonsterID = :tripMonsterID_selected_from_browse_TripsHasMonsters_page; 
