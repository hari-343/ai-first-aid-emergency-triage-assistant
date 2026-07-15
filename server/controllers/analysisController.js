// controllers/analysisController.js
// Core AI diagnosis controller - receives symptoms (and optional image),
// calls the Gemini AI service, saves the result as a MedicalReport, and returns it.

const path = require("path");
const MedicalReport = require("../models/MedicalReport");
const User = require("../models/User");
const {
  analyzeSymptoms,
  analyzeSymptomsWithImage,
} = require("../utils/geminiService");

/**
 * @desc    Analyze symptoms (with optional image) using Gemini AI and save report
 * @route   POST /api/analysis
 * @access  Private
 */
const createAnalysis = async (req, res, next) => {
  try {
    const { symptoms, additionalInfo } = req.body;

    if (!symptoms && !req.file) {
      res.status(400);
      throw new Error("Please provide symptoms or upload an image");
    }

    // Pull relevant profile info to give the AI more context for a better assessment
    const userProfile = await User.findById(req.user._id);

    let aiResult;
    let imagePath = null;

    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
      const absolutePath = path.join(__dirname, "..", "uploads", req.file.filename);
      aiResult = await analyzeSymptomsWithImage(
        symptoms,
        additionalInfo,
        absolutePath,
        req.file.mimetype,
        userProfile
      );
    } else {
      aiResult = await analyzeSymptoms(symptoms, additionalInfo, userProfile);
    }

    const { parsed, raw } = aiResult;

    const report = await MedicalReport.create({
      user: req.user._id,
      symptoms: symptoms || "N/A (image-based analysis)",
      additionalInfo: additionalInfo || "",
      imagePath,
      disease: parsed.disease,
      confidence: parsed.confidence,
      emergencyLevel: parsed.emergencyLevel,
      reason: parsed.reason,
      firstAid: parsed.firstAid,
      precautions: parsed.precautions,
      recommendedDoctor: parsed.recommendedDoctor,
      hospitalVisit: parsed.hospitalVisit,
      rawAiResponse: raw,
    });

    res.status(201).json(report);
  } catch (error) {
    // If Gemini API key is missing/invalid, give a clearer error message
    if (error.message && error.message.includes("API key")) {
      error.message =
        "AI service configuration error. Please check the GEMINI_API_KEY environment variable.";
    }
    next(error);
  }
};

module.exports = { createAnalysis };
