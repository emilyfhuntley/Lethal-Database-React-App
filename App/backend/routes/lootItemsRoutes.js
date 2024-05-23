//Citation for the following lootItemsRoutes.js file:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

const express = require("express");
const router = express.Router();
const {
  getLootItems,
  getLootItemByID,
  createLootItem,
  updateLootItem,
  deleteLootItem,
} = require("../controllers/lootItemsController");

router.get("/", getLootItems);
router.get("/:id", getLootItemByID);
router.post("/", createLootItem);
router.put("/:id", updateLootItem);
router.delete("/:id", deleteLootItem);

module.exports = router;
