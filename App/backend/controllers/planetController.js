// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns all rows of planets in bsg_planets
const getPlanet= async (req, res) => {
  try {
    // Select all rows from the "bsg_planets" table
    const query = "SELECT * FROM bsg_planets";
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching planets from the database:", error);
    res.status(500).json({ error: "Error fetching planets" });
  }
};

// Returns a single person by their unique ID from bsg_planets
const getPlanetByID = async (req, res) => {
  try {
    const planetID = req.params.id;
    const query = "SELECT * FROM bsg_planets WHERE id = ?";
    const [result] = await db.query(query, [planetID]);
    // Check if person was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Person not found" });
    }
    const planet = result[0];
    res.json(planet);
  } catch (error) {
    console.error("Error fetching planet from the database:", error);
    res.status(500).json({ error: "Error fetching planet" });
  }
};

// Returns status of creation of new person in bsg_planets
const createPlanet = async (req, res) => {
  try {
    const { name, population, language, capital } = req.body;
    const query =
      "INSERT INTO bsg_planets (name, population, language, capital) VALUES (?, ?, ?, ?)";

    const response = await db.query(query, [
      name,
      population,
      language === "" ? null : parseInt(language),
      capital,
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating planet:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating planet" });
  }
};


const updatePlanet = async (req, res) => {
  // Get the person ID
  const planetID = req.params.id;
  // Get the person object
  const newPlanet = req.body;

  try {
    const [data] = await db.query("SELECT * FROM bsg_planets WHERE id = ?", [
      planetID,
    ]);

    const oldPlanet = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newPlanet, oldPlanet)) {
      const query =
        "UPDATE bsg_planets SET name=?, population=?, language=?, capital=? WHERE id=?";

      // Homeoworld is NULL-able FK in bsg_planets, has to be valid INT FK ID or NULL
      //const hw = newPlanet.homeworld === "" ? null : newPerson.homeworld;

      const values = [
        newPlanet.name,
        newPlanet.population,
        //hw,
        newPlanet.language,
        newPlanet.capital,
        planetID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "Planet updated successfully." });
    }

    res.json({ message: "Person details are the same, no update" });
  } catch (error) {
    console.log("Error updating person", error);
    res
      .status(500)
      .json({ error: `Error updating the person with id ${planetID}` });
  }
};

// Endpoint to delete a customer from the database
const deletePlanet = async (req, res) => {
  console.log("Deleting person with id:", req.params.id);
  const planetID = req.params.id;

  try {
    // Ensure the person exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM bsg_planets WHERE id = ?",
      [planetID]
    );

    // If the person doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Person not found");
    }

    // Delete related records from the intersection table (see FK contraints bsg_cert_planets)
    //const [response] = await db.query(
      //"DELETE FROM bsg_cert_planets WHERE pid = ?",
      //[planetID]
    //);

    //console.log(
      //"Deleted",
      //response.affectedRows,
      //"rows from bsg_cert_planets intersection table"
    //);

    // Delete the person from bsg_people
    await db.query("DELETE FROM bsg_planets WHERE id = ?", [planetID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Planet deleted successfully" })
  } catch (error) {
    console.error("Error deleting planet from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getPlanet,
  getPlanetByID,
  createPlanet,
  updatePlanet,
  deletePlanet,
};
