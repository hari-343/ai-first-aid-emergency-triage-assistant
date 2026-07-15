// routes/profileRoutes.js
// Routes for viewing and updating the logged-in user's profile

const express = require("express");
const router = express.Router();
const { getProfile, updateProfile } = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");

// @route  GET /api/profile (protected)
router.get("/", protect, getProfile);

// @route  PUT /api/profile (protected)
router.put("/", protect, updateProfile);

module.exports = router;
