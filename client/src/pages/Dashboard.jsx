// pages/Dashboard.jsx
// Main authenticated dashboard - shows quick actions and recent reports summary

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getReportsApi } from "../services/api";
import Loader from "../components/Loader";
import EmergencyBadge from "../components/EmergencyBadge";

const Dashboard = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const { data } = await getReportsApi();
        setReports(data);
      } catch (err) {
        setError("Failed to load your recent reports.");
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const stats = {
    total: reports.length,
    red: reports.filter((r) => r.emergencyLevel === "Red").length,
    yellow: reports.filter((r) => r.emergencyLevel === "Yellow").length,
    green: reports.filter((r) => r.emergencyLevel === "Green").length,
  };

  const quickActions = [
    { to: "/symptom-check", icon: "🩺", title: "New Symptom Check", desc: "Start a new AI triage assessment" },
    { to: "/history", icon: "📋", title: "Medical History", desc: "View all your past reports" },
    { to: "/hospitals", icon: "🏥", title: "Nearby Hospitals", desc: "Find hospitals near your location" },
    { to: "/emergency-numbers", icon: "🚨", title: "Emergency Numbers", desc: "Quick access to emergency contacts" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1">Here's an overview of your health activity.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-xs text-gray-500 mt-1">Total Reports</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-emergency-green">{stats.green}</div>
          <div className="text-xs text-gray-500 mt-1">Low Risk</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-emergency-yellow">{stats.yellow}</div>
          <div className="text-xs text-gray-500 mt-1">Moderate Risk</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-emergency-red">{stats.red}</div>
          <div className="text-xs text-gray-500 mt-1">Emergencies</div>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {quickActions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="card hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="text-3xl mb-2">{action.icon}</div>
            <h3 className="font-semibold text-gray-900">{action.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{action.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recent Reports */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
        <Link to="/history" className="text-sm text-primary-600 font-medium hover:underline">
          View all →
        </Link>
      </div>

      {loading ? (
        <Loader text="Loading recent reports..." />
      ) : error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : reports.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 mb-4">You haven't submitted any symptom checks yet.</p>
          <Link to="/symptom-check" className="btn-primary inline-block">
            Start Your First Check
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.slice(0, 5).map((report) => (
            <Link
              key={report._id}
              to={`/history/${report._id}`}
              className="card flex items-center justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <p className="font-medium text-gray-900">{report.disease}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {new Date(report.createdAt).toLocaleString()}
                </p>
              </div>
              <EmergencyBadge level={report.emergencyLevel} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
