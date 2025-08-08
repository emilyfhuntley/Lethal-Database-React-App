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
