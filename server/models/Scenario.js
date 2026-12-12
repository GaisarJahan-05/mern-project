
const mongoose = require("mongoose");

const decisionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true,
    trim: true
  },

  benefit: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },

  risk: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  }
});

const scenarioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    decisions: {
      type: [decisionSchema],
      default: []
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Scenario", scenarioSchema);
