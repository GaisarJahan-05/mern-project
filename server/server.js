
const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const scenarioRoutes = require("./routes/scenarioRoutes");
const simulationRoutes = require("./routes/simulationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/scenarios", scenarioRoutes);
app.use("/api/simulations", simulationRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("ParallelWorld API is running!");
});

// Server Configuration
const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("================================");
      console.log("ParallelWorld Backend Started");
      console.log(`Server running on port ${PORT}`);
      console.log("MongoDB Connected Successfully");
      console.log("================================");
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
