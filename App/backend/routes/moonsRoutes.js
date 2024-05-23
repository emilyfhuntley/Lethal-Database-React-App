//Citation for the following moonsRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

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
