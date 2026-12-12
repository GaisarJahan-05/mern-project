
const Scenario = require("../models/Scenario");
const Simulation = require("../models/Simulation");

// RUN AND SAVE SIMULATION
const runSimulation = async (req, res) => {
  try {
    const { scenarioId } = req.params;

    // Find scenario belonging to logged-in user
    const scenario = await Scenario.findOne({
      _id: scenarioId,
      createdBy: req.user.id
    });

    if (!scenario) {
      return res.status(404).json({
        message: "Scenario not found"
      });
    }

    const decisions = scenario.decisions || [];

    if (decisions.length === 0) {
      return res.status(400).json({
        message: "Add decision paths before running simulation"
      });
    }

    // Calculate scores
    const results = decisions.map((item) => ({
      decisionId: item._id,
      title: item.title,
      description: item.description,
      benefit: Number(item.benefit),
      risk: Number(item.risk),
      score:
        Number(item.benefit) * 10 +
        (10 - Number(item.risk)) * 5
    }));

    // Sort by highest score
    results.sort((a, b) => b.score - a.score);

    // Assign ranks
    const rankedResults = results.map((item, index) => ({
      ...item,
      rank: index + 1
    }));

    const bestDecision = rankedResults[0];

    // Save simulation in MongoDB
    const simulation = await Simulation.create({
      scenario: scenario._id,
      createdBy: req.user.id,
      scenarioTitle: scenario.title,
      results: rankedResults,
      highestScoringDecision: bestDecision.title,
      highestScore: bestDecision.score
    });

    res.status(201).json({
      message: "Simulation completed and saved successfully",
      simulation
    });

  } catch (error) {
    res.status(500).json({
      message: "Simulation failed",
      error: error.message
    });
  }
};

// GET SIMULATION HISTORY
const getSimulationHistory = async (req, res) => {
  try {
    const simulations = await Simulation.find({
      createdBy: req.user.id
    })
      .sort({ createdAt: -1 })
      .populate("scenario", "title category");

    res.status(200).json({
      count: simulations.length,
      simulations
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch simulation history",
      error: error.message
    });
  }
};

// GET SINGLE SIMULATION
const getSimulationById = async (req, res) => {
  try {
    const simulation = await Simulation.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    }).populate("scenario", "title category");

    if (!simulation) {
      return res.status(404).json({
        message: "Simulation not found"
      });
    }

    res.status(200).json({ simulation });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch simulation",
      error: error.message
    });
  }
};

module.exports = {
  runSimulation,
  getSimulationHistory,
  getSimulationById
};
