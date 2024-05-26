//Citation for the following tripsHasMonstersRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


const express = require("express");
const router = express.Router();
const {
  getTripsHasMonsters,
  getTripsHasMonstersUpdate,
  getTripsHasMonstersByID,
  createTripsHasMonsters,
  updateTripsHasMonsters,
  deleteTripsHasMonsters,
} = require("../controllers/tripsHasMonstersController");

router.get("/", getTripsHasMonsters);
router.get("/update", getTripsHasMonstersUpdate)
router.get("/:id", getTripsHasMonstersByID);
router.post("/", createTripsHasMonsters);
router.put("/:id", updateTripsHasMonsters);
router.delete("/:id", deleteTripsHasMonsters);

module.exports = router;
