//Citation for the following tripsRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

const express = require("express");
const router = express.Router();
const {
  getTrips,
  getTripByID,
  createTrip,
  updateTrip,
  deleteTrip,
} = require("../controllers/tripsController");

router.get("/", getTrips);
router.get("/:id", getTripByID);
router.post("/", createTrip);
router.put("/:id", updateTrip);
router.delete("/:id", deleteTrip);

module.exports = router;
