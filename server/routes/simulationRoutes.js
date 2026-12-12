
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  runSimulation,
  getSimulationHistory,
  getSimulationById
} = require("../controllers/simulationController");

// Run and save simulation
router.post("/run/:scenarioId", protect, runSimulation);

// Get all simulation history
router.get("/history", protect, getSimulationHistory);

// Get one simulation result
router.get("/:id", protect, getSimulationById);

module.exports = router;
