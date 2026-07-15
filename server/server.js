// server.js
// Entry point for the AI First Aid & Emergency Triage Assistant backend

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Route imports
const authRoutes = require("./routes/authRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const reportRoutes = require("./routes/reportRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Connect to MongoDB Atlas
connectDB();

const app = express();

// ------------------ Middleware ------------------

// Enable CORS for the frontend URL (defaults to allow all if not set)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  })
);

// Parse incoming JSON and urlencoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically so the frontend can display them
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ------------------ Routes ------------------

app.get("/", (req, res) => {
  res.json({
    message: "AI First Aid & Emergency Triage Assistant API is running",
    status: "ok",
  });
});

// Simple health check endpoint (useful for Render/uptime monitors)
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/profile", profileRoutes);

// ------------------ Error Handling ------------------

app.use(notFound);
app.use(errorHandler);

// ------------------ Start Server ------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
