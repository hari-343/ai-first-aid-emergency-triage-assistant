// pages/DiagnosisResult.jsx
// Displays the AI diagnosis/triage result for a specific report

import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { getReportByIdApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import EmergencyBadge from "../components/EmergencyBadge";
import Loader from "../components/Loader";
import { generateReportPdf } from "../utils/pdfGenerator";
import { API_BASE_URL } from "../services/api";

const DiagnosisResult = () => {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useAuth();

  const [report, setReport] = useState(location.state?.report || null);
  const [loading, setLoading] = useState(!location.state?.report);
  const [error, setError] = useState("");

  useEffect(() => {
    // If we didn't get the report via navigation state (e.g. direct link/refresh), fetch it
    if (!report) {
      const fetchReport = async () => {
        try {
          const { data } = await getReportByIdApi(id);
          setReport(data);
        } catch (err) {
          setError("Could not load this report. It may have been deleted.");
        } finally {
          setLoading(false);
        }
      };
      fetchReport();
    }
  }, [id, report]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="lg" text="Loading report..." />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-red-600 mb-4">{error || "Report not found."}</p>
        <Link to="/dashboard" className="btn-primary inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const isEmergency = report.emergencyLevel === "Red";

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {isEmergency && (
        <div className="bg-emergency-redBg border-2 border-emergency-red text-emergency-red rounded-xl px-5 py-4 mb-6 text-center animate-pulse-slow">
          <p className="font-bold text-lg">🚨 This appears to be a medical emergency</p>
          <p className="text-sm mt-1">
            Please call your local emergency number immediately or go to the nearest
            emergency room. Do not wait.
          </p>
        </div>
      )}

      <div className="card mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">AI Triage Result</h1>
          <EmergencyBadge level={report.emergencyLevel} size="lg" />
        </div>

        {report.imagePath && (
          <img
            src={`${API_BASE_URL}${report.imagePath}`}
            alt="Uploaded medical"
            className="max-h-72 rounded-xl border border-gray-200 mb-6 object-contain"
          />
        )}

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Possible Condition</p>
            <p className="font-semibold text-gray-900 mt-0.5">{report.disease}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">AI Confidence</p>
            <p className="font-semibold text-gray-900 mt-0.5">{report.confidence}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Recommended Doctor</p>
            <p className="font-semibold text-gray-900 mt-0.5">{report.recommendedDoctor}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Hospital Visit</p>
            <p className="font-semibold text-gray-900 mt-0.5">{report.hospitalVisit}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-1.5">Why This Assessment?</h3>
          <p className="text-sm text-gray-600">{report.reason}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">🧰 Immediate First Aid Steps</h3>
          <ol className="space-y-2">
            {report.firstAid.map((step, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-gray-700">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-primary-100 text-primary-700 font-semibold flex items-center justify-center text-xs">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mb-2">
          <h3 className="font-semibold text-gray-900 mb-2">⚠️ Precautions</h3>
          <ul className="space-y-1.5 list-disc list-inside text-sm text-gray-700">
            {report.precautions.map((p, idx) => (
              <li key={idx}>{p}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => generateReportPdf(report, user)}
          className="btn-primary flex items-center gap-2"
        >
          📄 Download PDF Report
        </button>
        <Link to="/hospitals" className="btn-secondary">
          🏥 Find Nearby Hospitals
        </Link>
        <Link to="/symptom-check" className="btn-secondary">
          🔄 New Symptom Check
        </Link>
        <Link to="/history" className="btn-secondary">
          📋 View History
        </Link>
      </div>

      <p className="text-xs text-gray-400 mt-6 text-center">
        This AI-generated assessment is for general educational purposes only and is not a
        medical diagnosis. Always consult a licensed healthcare professional.
      </p>
    </div>
  );
};

export default DiagnosisResult;
