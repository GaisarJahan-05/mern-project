
const Scenario = require("../models/Scenario");
const Simulation = require("../models/Simulation");

// CREATE SCENARIO
const createScenario = async (req, res) => {
  try {
    const { title, category, description, decisions } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const scenario = await Scenario.create({
      title,
      category,
      description,
      decisions: decisions || [],
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Scenario created successfully",
      scenario
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to create scenario",
      error: error.message
    });
  }
};


// GET ALL SCENARIOS
const getScenarios = async (req, res) => {
  try {
    const scenarios = await Scenario.find({
      createdBy: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: scenarios.length,
      scenarios
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch scenarios",
      error: error.message
    });
  }
};


// GET SINGLE SCENARIO
const getScenarioById = async (req, res) => {
  try {
    const scenario = await Scenario.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!scenario) {
      return res.status(404).json({
        message: "Scenario not found"
      });
    }

    res.status(200).json({ scenario });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch scenario",
      error: error.message
    });
  }
};


// UPDATE SCENARIO
const updateScenario = async (req, res) => {
  try {
    const { title, category, description, decisions } = req.body;

    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (category !== undefined) updateData.category = category;
    if (description !== undefined) updateData.description = description;
    if (decisions !== undefined) updateData.decisions = decisions;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No update data provided"
      });
    }

    const scenario = await Scenario.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user.id
      },
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    );

    if (!scenario) {
      return res.status(404).json({
        message: "Scenario not found"
      });
    }

    res.status(200).json({
      message: "Scenario updated successfully",
      scenario
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to update scenario",
      error: error.message
    });
  }
};


// DELETE SCENARIO AND ITS SIMULATION HISTORY
const deleteScenario = async (req, res) => {
  try {
    const scenario = await Scenario.findOne({
      _id: req.params.id,
      createdBy: req.user.id
    });

    if (!scenario) {
      return res.status(404).json({
        message: "Scenario not found"
      });
    }

    // Delete related simulation history
    await Simulation.deleteMany({
      scenario: scenario._id,
      createdBy: req.user.id
    });

    // Delete scenario
    await Scenario.deleteOne({
      _id: scenario._id,
      createdBy: req.user.id
    });

    res.status(200).json({
      message: "Scenario and related simulation history deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete scenario",
      error: error.message
    });
  }
};


module.exports = {
  createScenario,
  getScenarios,
  getScenarioById,
  updateScenario,
  deleteScenario
};

