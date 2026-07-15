// utils/geminiService.js
// Handles all communication with the Google Gemini API for
// symptom analysis, image analysis, and emergency triage classification.

const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// The system instruction that defines the AI's role, tone, and required output format.
// It strictly instructs the model to reply with valid JSON only, so the backend
// can reliably parse it into the MedicalReport schema.
const SYSTEM_INSTRUCTION = `
You are an AI First Aid & Emergency Triage Assistant embedded inside a healthcare web application.
You are NOT a licensed doctor and you must never claim to be one. Your purpose is to provide
general, educational, non-diagnostic first-aid guidance and to help the user understand how
urgently they should seek professional medical care.

Rules:
1. Always be cautious. When in doubt, classify a case as more urgent rather than less urgent.
2. Never provide specific medication dosages. You may mention general over-the-counter category names
   (e.g. "a fever reducer such as paracetamol/acetaminophen may be considered as per package instructions
   and if there are no contraindications") but never exact doses.
3. Always recommend professional medical consultation for anything beyond minor, self-limiting issues.
4. If the description suggests a life-threatening emergency (e.g. chest pain, severe bleeding, difficulty
   breathing, stroke symptoms, loss of consciousness, severe allergic reaction, suicidal ideation, poisoning),
   classify as "Red" and instruct the user to call local emergency services immediately.
5. Respond with ONLY a single valid JSON object and nothing else - no markdown fences, no preamble, no
   explanation outside the JSON. The JSON must match this exact structure:

{
  "disease": "string - most likely condition or general description of the issue",
  "confidence": number (0-100, your estimated confidence in this assessment),
  "emergencyLevel": "Green" | "Yellow" | "Red",
  "reason": "string - brief clinical reasoning for the classification, written in plain language",
  "firstAid": ["array", "of", "short", "actionable", "first-aid", "steps"],
  "precautions": ["array", "of", "precautions", "or", "things", "to", "avoid"],
  "recommendedDoctor": "string - type of specialist or general physician to consult",
  "hospitalVisit": "string - e.g. 'Immediately / Call emergency services', 'Within 24 hours', 'Within a few days', 'Not required unless symptoms worsen'"
}

Emergency level meanings:
- Green = Low risk, manageable at home with basic first aid.
- Yellow = Moderate risk, should see a doctor soon but not a life-threatening emergency.
- Red = Emergency, requires immediate professional medical attention or emergency services.
`;

/**
 * Attempts to safely parse the AI's JSON response, stripping any markdown
 * fences the model may have added despite instructions not to.
 */
const parseAiResponse = (rawText) => {
  let cleaned = rawText.trim();

  // Strip ```json ... ``` or ``` ... ``` fences if present
  cleaned = cleaned.replace(/^```json\s*/i, "").replace(/^```\s*/i, "");
  cleaned = cleaned.replace(/```\s*$/i, "");

  try {
    const parsed = JSON.parse(cleaned);
    return parsed;
  } catch (err) {
    console.error("Failed to parse Gemini JSON response:", err.message);
    // Fallback structure so the app never crashes even if AI misbehaves
    return {
      disease: "Unable to determine (AI parsing error)",
      confidence: 0,
      emergencyLevel: "Yellow",
      reason:
        "The AI response could not be parsed reliably. Please consult a medical professional to be safe.",
      firstAid: [
        "Stay calm and monitor your symptoms.",
        "If symptoms worsen, seek medical attention immediately.",
      ],
      precautions: ["Avoid self-medicating without professional advice."],
      recommendedDoctor: "General Physician",
      hospitalVisit: "Within 24 hours if symptoms persist or worsen",
    };
  }
};

/**
 * Converts a local image file into the base64 inline-data format
 * required by the Gemini API.
 */
const fileToGenerativePart = (filePath, mimeType) => {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(filePath)).toString("base64"),
      mimeType,
    },
  };
};

/**
 * Analyzes symptoms (text only) using Gemini and returns a structured triage object.
 * @param {string} symptoms
 * @param {string} additionalInfo
 * @param {object} userProfile - basic demographic info to give the AI more context
 */
const analyzeSymptoms = async (symptoms, additionalInfo, userProfile = {}) => {
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_TEXT_MODEL || "gemini-1.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const prompt = `
Patient context: Age: ${userProfile.age || "unknown"}, Gender: ${userProfile.gender || "unknown"},
Known allergies: ${userProfile.allergies || "none reported"},
Chronic conditions: ${userProfile.chronicConditions || "none reported"}.

Reported symptoms: ${symptoms}

Additional information provided by the patient: ${additionalInfo || "None"}

Analyze the above and respond with the required JSON object only.
`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  return { parsed: parseAiResponse(responseText), raw: responseText };
};

/**
 * Analyzes symptoms + an uploaded wound/skin image using Gemini Vision
 * and returns a structured triage object.
 * @param {string} symptoms
 * @param {string} additionalInfo
 * @param {string} imagePath - local path to the uploaded image on disk
 * @param {string} mimeType - image mime type (e.g. image/jpeg)
 * @param {object} userProfile
 */
const analyzeSymptomsWithImage = async (
  symptoms,
  additionalInfo,
  imagePath,
  mimeType,
  userProfile = {}
) => {
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_VISION_MODEL || "gemini-1.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  const imagePart = fileToGenerativePart(imagePath, mimeType);

  const prompt = `
Patient context: Age: ${userProfile.age || "unknown"}, Gender: ${userProfile.gender || "unknown"},
Known allergies: ${userProfile.allergies || "none reported"},
Chronic conditions: ${userProfile.chronicConditions || "none reported"}.

Reported symptoms: ${symptoms || "See attached image."}

Additional information provided by the patient: ${additionalInfo || "None"}

An image of the wound/skin condition is attached. Carefully examine the image along with the
reported symptoms and respond with the required JSON object only.
`;

  const result = await model.generateContent([prompt, imagePart]);
  const responseText = result.response.text();
  return { parsed: parseAiResponse(responseText), raw: responseText };
};

module.exports = {
  analyzeSymptoms,
  analyzeSymptomsWithImage,
};
