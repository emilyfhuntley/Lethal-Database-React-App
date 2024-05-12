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
