const express = require("express");
const router = express.Router();
const {
  getPlanet,
  getPlanetByID,
  createPlanet,
  updatePlanet,
  deletePlanet,
} = require("../controllers/planetController");

router.get("/", getPlanet);
router.get("/:id", getPlanetByID);
router.post("/", createPlanet);
router.put("/:id", updatePlanet);
router.delete("/:id", deletePlanet);

module.exports = router;
