
const mongoose = require("mongoose");

const simulationResultSchema = new mongoose.Schema({
  decisionId: {
    type: mongoose.Schema.Types.ObjectId
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  benefit: {
    type: Number,
    required: true
  },
  risk: {
    type: Number,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  rank: {
    type: Number,
    required: true
  }
});

const simulationSchema = new mongoose.Schema(
  {
    scenario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scenario",
      required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    scenarioTitle: {
      type: String,
      required: true
    },
    results: {
      type: [simulationResultSchema],
      default: []
    },
    highestScoringDecision: {
      type: String,
      default: ""
    },
    highestScore: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Simulation", simulationSchema);
