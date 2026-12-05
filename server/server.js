import cookieParser from "cookie-parser";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

// Load environment variables
dotenv.config();

// Initialise Express
const app = express();

// Allowed frontend addresses
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:4173"
];

// Middleware
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true
  })
);

app.use(express.json());

app.use(cookieParser());

app.use(
  express.urlencoded({
    extended: true
  })
);

// Home API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to NagarWatch API"
  });
});

// Health check API
app.get("/api/health", (req, res) => {

  const connected =
    mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    success: connected,
    application: "NagarWatch",
    message: "NagarWatch backend is running",
    database: connected
      ? "Connected"
      : "Disconnected",
    timestamp: new Date().toISOString()
  });

});
// Authentication routes
app.use("/api/auth", authRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global error handler
app.use((err, req, res, next) => {

  console.error(err.message);

  res.status(err.status || 500).json({
    success: false,
    message: "Internal server error"
  });

});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {

  await connectDB();

  app.listen(PORT, "127.0.0.1", () => {

    console.log(
      `NagarWatch server running on port ${PORT}`
    );

    console.log(
      `http://localhost:${PORT}`
    );

  });

};

startServer();
