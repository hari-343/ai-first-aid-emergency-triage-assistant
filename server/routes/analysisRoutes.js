// routes/analysisRoutes.js
// Route for submitting symptoms/images for AI triage analysis

const express = require("express");
const router = express.Router();
const { createAnalysis } = require("../controllers/analysisController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// @route  POST /api/analysis (protected, accepts optional single image field "image")
router.post("/", protect, upload.single("image"), createAnalysis);

module.exports = router;
