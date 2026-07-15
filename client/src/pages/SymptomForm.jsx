// pages/SymptomForm.jsx
// Form where users describe symptoms and optionally upload an image for AI triage analysis

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitAnalysisApi } from "../services/api";
import ImageUpload from "../components/ImageUpload";
import Loader from "../components/Loader";

const SymptomForm = () => {
  const [symptoms, setSymptoms] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!symptoms.trim() && !image) {
      setError("Please describe your symptoms or upload an image.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("symptoms", symptoms);
      formData.append("additionalInfo", additionalInfo);
      if (image) {
        formData.append("image", image);
      }

      const { data } = await submitAnalysisApi(formData);

      // Navigate to the result page, passing the report id
      navigate(`/diagnosis/${data._id}`, { state: { report: data } });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while analyzing your symptoms. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">AI Symptom Check</h1>
        <p className="text-gray-500 mt-2">
          Describe what you're experiencing. Add a photo if it's a visible wound or skin issue.
        </p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm rounded-lg px-4 py-3 mb-6">
        ⚠️ If you are experiencing a life-threatening emergency (severe bleeding, chest pain,
        difficulty breathing, loss of consciousness), call your local emergency number immediately
        instead of using this tool.
      </div>

      {loading ? (
        <div className="card">
          <Loader size="lg" text="Analyzing your symptoms with AI... this may take a few seconds" />
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="label-text" htmlFor="symptoms">
              Describe Your Symptoms
            </label>
            <textarea
              id="symptoms"
              rows={5}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="input-field resize-none"
              placeholder="e.g. I have a throbbing headache since this morning, mild fever, and slight nausea..."
            />
          </div>

          <div>
            <label className="label-text" htmlFor="additionalInfo">
              Additional Information (optional)
            </label>
            <textarea
              id="additionalInfo"
              rows={3}
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              className="input-field resize-none"
              placeholder="e.g. How long has this been going on? Any medications taken? Any recent injury?"
            />
          </div>

          <div>
            <label className="label-text">Upload a Wound / Skin Photo (optional)</label>
            <ImageUpload onImageSelect={setImage} onImageRemove={() => setImage(null)} />
          </div>

          <button type="submit" className="btn-primary w-full text-base py-3">
            🔍 Analyze My Symptoms
          </button>
        </form>
      )}
    </div>
  );
};

export default SymptomForm;
