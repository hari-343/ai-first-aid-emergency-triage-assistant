// pages/History.jsx
// Displays the user's full medical report history with filtering and delete options

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getReportsApi, deleteReportApi } from "../services/api";
import EmergencyBadge from "../components/EmergencyBadge";
import Loader from "../components/Loader";

const History = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const { data } = await getReportsApi();
      setReports(data);
    } catch (err) {
      setError("Failed to load your medical history.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report? This cannot be undone.")) {
      return;
    }
    setDeletingId(id);
    try {
      await deleteReportApi(id);
      setReports((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert("Failed to delete report. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredReports =
    filter === "All" ? reports : reports.filter((r) => r.emergencyLevel === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Medical History</h1>
          <p className="text-gray-500 mt-1">All your past AI symptom checks and reports</p>
        </div>
        <Link to="/symptom-check" className="btn-primary">
          + New Check
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["All", "Green", "Yellow", "Red"].map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              filter === level
                ? "bg-primary-600 text-white border-primary-600"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader size="lg" text="Loading history..." />
      ) : error ? (
        <p className="text-red-600 text-sm">{error}</p>
      ) : filteredReports.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No reports found for this filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReports.map((report) => (
            <div
              key={report._id}
              className="card flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow"
            >
              <Link to={`/history/${report._id}`} className="flex-1 min-w-[200px]">
                <p className="font-semibold text-gray-900">{report.disease}</p>
                <p className="text-sm text-gray-500 mt-0.5 line-clamp-1">{report.symptoms}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(report.createdAt).toLocaleString()}
                </p>
              </Link>
              <div className="flex items-center gap-3">
                <EmergencyBadge level={report.emergencyLevel} />
                <button
                  onClick={() => handleDelete(report._id)}
                  disabled={deletingId === report._id}
                  className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50"
                >
                  {deletingId === report._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
