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
