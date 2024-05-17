const express = require("express");
const router = express.Router();
const { resetDatabase } = require("../controllers/resetController");

router.get("/", resetDatabase);
//router.get("/:id", getMoonByID);
//router.post("/", createMoon);
//router.put("/:id", updateMoon);
//router.delete("/:id", deleteMoon);

module.exports = router;
