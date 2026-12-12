
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createScenario,
  getScenarios,
  getScenarioById,
  updateScenario,
  deleteScenario
} = require("../controllers/scenarioController");

// All routes require login

// CREATE SCENARIO
router.post("/", protect, createScenario);

// GET ALL SCENARIOS
router.get("/", protect, getScenarios);

// GET SINGLE SCENARIO
router.get("/:id", protect, getScenarioById);

// UPDATE SCENARIO
router.put("/:id", protect, updateScenario);

// DELETE SCENARIO
router.delete("/:id", protect, deleteScenario);

module.exports = router;
