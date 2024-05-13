// Load db config
const db = require("../database/config");
// Load .env variables
require("dotenv").config();
// Util to deep-compare two objects
const lodash = require("lodash");

// Returns all rows of employee in Employees
const getEmployees = async (req, res) => {
  try {
    // Select all rows from the "Employees" table
    const query = "SELECT * FROM Employees";
    // Execute the query using the "db" object from the configuration file
    const [rows] = await db.query(query);
    // Send back the rows to the client
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching employees from the database:", error);
    res.status(500).json({ error: "Error fetching employees" });
  }
};

// Returns a single employee by their unique ID from Employees
const getEmployeeByID = async (req, res) => {
  try {
    const employeeID = req.params.id;
    const query = "SELECT * FROM Employees WHERE employeeID = ?";
    const [result] = await db.query(query, [employeeID]);
    // Check if employee was found
    if (result.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }
    const employee = result[0];
    res.json(employee);
  } catch (error) {
    console.error("Error fetching employee from the database:", error);
    res.status(500).json({ error: "Error fetching employee" });
  }
};

const statusMapping = {
    "Dead": 0,
    "Alive": 1
};

// Returns status of creation of new employee in Employees
const createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, rank, status } = req.body;
    const statusMapped = statusMapping[status] || status;
    console.log("Mapped Status:", statusMapped);
    const query =
      "INSERT INTO Employees (firstName, lastName, rank, status) VALUES (?, ?, ?, ?)";

    const response = await db.query(query, [
      firstName,
      lastName,
      rank,
      statusMapped,
    ]);
    res.status(201).json(response);
  } catch (error) {
    // Print the error for the dev
    console.error("Error creating employee:", error);
    // Inform the client of the error
    res.status(500).json({ error: "Error creating employee" });
  }
};


const updateEmployee = async (req, res) => {
  // Get the employee ID
  const employeeID = req.params.id;
  // Get the employee object
  const newEmployee = req.body;

  try {
    const [data] = await db.query("SELECT * FROM Employees WHERE employeeID = ?", [
      employeeID,
    ]);

    const oldEmployee = data[0];

    // If any attributes are not equal, perform update
    if (!lodash.isEqual(newEmployee, oldEmployee)) {
      const query =
        "UPDATE Employees SET firstName=?, lastName=?, rank=?, status=? WHERE employeeID = ?";
      
        console.log("Mapped Status:", newEmployee.status);
      const values = [
        newEmployee.firstName,
        newEmployee.lastName,
        newEmployee.rank,
        newEmployee.status,
        employeeID,
      ];

      // Perform the update
      await db.query(query, values);
      // Inform client of success and return 
      return res.json({ message: "Employee updated successfully." });
    }

    res.json({ message: "Employee details are the same, no update" });
  } catch (error) {
    console.log("Error updating Employee", error);
    res
      .status(500)
      .json({ error: `Error updating the employee with id ${employeeID}` });
  }
};

// Endpoint to delete an employee from the database
const deleteEmployee = async (req, res) => {
  console.log("Deleting employee with id:", req.params.id);
  const employeeID = req.params.id;

  try {
    // Ensure the employee exitst
    const [isExisting] = await db.query(
      "SELECT 1 FROM Employees WHERE employeeID = ?",
      [employeeID]
    );

    // If the employee doesn't exist, return an error
    if (isExisting.length === 0) {
      return res.status(404).send("Employee not found");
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

    // Delete the employee from Employees
    await db.query("DELETE FROM Employees WHERE employeeID  = ?", [employeeID]);

    // Return the appropriate status code
    res.status(204).json({ message: "Employee deleted successfully" })
  } catch (error) {
    console.error("Error deleting employee from the database:", error);
    res.status(500).json({ error: error.message });
  }
};

// Export the functions as methods of an object
module.exports = {
  getEmployees,
  getEmployeeByID,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
