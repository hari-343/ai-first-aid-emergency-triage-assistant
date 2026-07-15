// models/MedicalReport.js
// Mongoose schema for storing AI-generated medical triage reports

const mongoose = require("mongoose");

const medicalReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    symptoms: {
      type: String,
      required: [true, "Symptoms description is required"],
    },
    additionalInfo: {
      type: String,
      default: "",
    },
    imagePath: {
      type: String, // relative path or URL to uploaded wound/skin image
      default: null,
    },
    // ------ AI Diagnosis Output ------
    disease: {
      type: String,
      default: "Unknown",
    },
    confidence: {
      type: Number, // percentage 0-100
      default: 0,
    },
    emergencyLevel: {
      type: String,
      enum: ["Green", "Yellow", "Red"],
      default: "Green",
    },
    reason: {
      type: String,
      default: "",
    },
    firstAid: {
      type: [String], // array of step-by-step first aid instructions
      default: [],
    },
    precautions: {
      type: [String],
      default: [],
    },
    recommendedDoctor: {
      type: String,
      default: "",
    },
    hospitalVisit: {
      type: String, // e.g. "Immediately", "Within 24 hours", "Not required"
      default: "",
    },
    rawAiResponse: {
      type: String, // full raw text response from Gemini, kept for audit/debugging
      default: "",
    },
  },
  { timestamps: true }
);

// Index to quickly fetch a user's reports sorted by most recent
medicalReportSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("MedicalReport", medicalReportSchema);
