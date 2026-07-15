// routes/reportRoutes.js
// Routes for viewing and managing medical report history

const express = require("express");
const router = express.Router();
const {
  getReports,
  getReportById,
  deleteReport,
} = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");

// @route  GET /api/reports (protected) - get all reports for logged-in user
router.get("/", protect, getReports);

// @route  GET /api/reports/:id (protected) - get single report
router.get("/:id", protect, getReportById);

// @route  DELETE /api/reports/:id (protected) - delete a report
router.delete("/:id", protect, deleteReport);

module.exports = router;
