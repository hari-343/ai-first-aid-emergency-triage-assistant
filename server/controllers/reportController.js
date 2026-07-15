// controllers/reportController.js
// Handles fetching and managing a user's saved medical reports (history)

const MedicalReport = require("../models/MedicalReport");

/**
 * @desc    Get all medical reports for the logged-in user (most recent first)
 * @route   GET /api/reports
 * @access  Private
 */
const getReports = async (req, res, next) => {
  try {
    const reports = await MedicalReport.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json(reports);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single medical report by ID
 * @route   GET /api/reports/:id
 * @access  Private
 */
const getReportById = async (req, res, next) => {
  try {
    const report = await MedicalReport.findById(req.params.id);

    if (!report) {
      res.status(404);
      throw new Error("Report not found");
    }

    // Ensure the report belongs to the logged-in user
    if (report.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to view this report");
    }

    res.status(200).json(report);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a medical report by ID
 * @route   DELETE /api/reports/:id
 * @access  Private
 */
const deleteReport = async (req, res, next) => {
  try {
    const report = await MedicalReport.findById(req.params.id);

    if (!report) {
      res.status(404);
      throw new Error("Report not found");
    }

    if (report.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to delete this report");
    }

    await report.deleteOne();
    res.status(200).json({ message: "Report deleted successfully", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = { getReports, getReportById, deleteReport };
