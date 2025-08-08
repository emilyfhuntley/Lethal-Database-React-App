const express = require("express");
const router = express.Router();
const {
  getMonsters,
  getMonsterByID,
  createMonster,
  updateMonster,
  deleteMonster,
} = require("../controllers/monstersController");

router.get("/", getMonsters);
router.get("/:id", getMonsterByID);
router.post("/", createMonster);
router.put("/:id", updateMonster);
router.delete("/:id", deleteMonster);

module.exports = router;
