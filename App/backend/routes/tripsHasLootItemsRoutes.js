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
