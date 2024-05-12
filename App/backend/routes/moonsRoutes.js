const express = require("express");
const router = express.Router();
const {
  getMoons,
  getMoonByID,
  createMoon,
  updateMoon,
  deleteMoon,
} = require("../controllers/moonsController");

router.get("/", getMoons);
router.get("/:id", getMoonByID);
router.post("/", createMoon);
router.put("/:id", updateMoon);
router.delete("/:id", deleteMoon);

module.exports = router;
