//Citation for the following tripsHasLootItemsRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app


const express = require("express");
const router = express.Router();
const {
getTripsHasLootItems,
getTripsHasLootItemsUpdate,
getTripsHasLootItemsByID,
createTripsHasLootItems,
updateTripsHasLootItems,
deleteTripsHasLootItems,
} = require("../controllers/tripsHasLootItemsController");

router.get("/update", getTripsHasLootItemsUpdate);
router.get("/", getTripsHasLootItems);
router.get("/:id", getTripsHasLootItemsByID);
router.post("/", createTripsHasLootItems);
router.put("/:id", updateTripsHasLootItems);
router.delete("/:id", deleteTripsHasLootItems);

module.exports = router;
