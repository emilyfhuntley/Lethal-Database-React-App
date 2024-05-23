//Citation for the following monstersRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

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
