// routes/authRoutes.js
// Routes for authentication: signup, login, get current user

const express = require("express");
const router = express.Router();
const { signup, login, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// @route  POST /api/auth/signup
router.post("/signup", signup);

// @route  POST /api/auth/login
router.post("/login", login);

// @route  GET /api/auth/me (protected)
router.get("/me", protect, getMe);

module.exports = router;
