// pages/Home.jsx
// Public landing page introducing the app

import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: "🩺",
      title: "AI Symptom Analysis",
      desc: "Describe your symptoms in plain language and get an instant AI-powered assessment.",
    },
    {
      icon: "📷",
      title: "Wound & Skin Image Analysis",
      desc: "Upload a photo of a wound or skin condition for AI-assisted visual analysis.",
    },
    {
      icon: "🚦",
      title: "Emergency Triage Levels",
      desc: "Get a clear Green / Yellow / Red classification so you know how urgently to act.",
    },
    {
      icon: "🧰",
      title: "First Aid Guidance",
      desc: "Receive step-by-step first aid instructions tailored to your situation.",
    },
    {
      icon: "🏥",
      title: "Nearby Hospitals",
      desc: "Quickly find hospitals and emergency rooms near your location.",
    },
    {
      icon: "📄",
      title: "Downloadable Reports",
      desc: "Save and download a PDF medical report to share with a doctor.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <span className="inline-block bg-emergency-redBg text-emergency-red text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            AI-Powered Emergency Triage
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            AI First Aid & Emergency <br className="hidden sm:block" /> Triage Assistant
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Get instant, AI-guided assessment of symptoms and wounds, understand
            your emergency risk level, and receive clear first-aid instructions —
            all in one place.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Link
              to={isAuthenticated ? "/symptom-check" : "/signup"}
              className="btn-primary text-base px-8 py-3"
            >
              {isAuthenticated ? "Start Symptom Check" : "Get Started Free"}
            </Link>
            <Link to="/emergency-numbers" className="btn-secondary text-base px-8 py-3">
              🚨 Emergency Numbers
            </Link>
          </div>

          <div className="mt-8 text-sm text-gray-400 max-w-xl mx-auto">
            ⚠️ This tool provides general educational guidance only and does not replace
            professional medical care. Always call emergency services for life-threatening situations.
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-3">
          Everything you need in a medical emergency
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
          Built to give you clarity and confidence when every second counts.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1.5">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Level Explainer */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
            Understanding Emergency Levels
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="card border-l-4 border-emergency-green">
              <div className="text-emergency-green font-bold mb-1">🟢 Green — Low Risk</div>
              <p className="text-sm text-gray-500">
                Manageable at home with basic first aid and self-care.
              </p>
            </div>
            <div className="card border-l-4 border-emergency-yellow">
              <div className="text-emergency-yellow font-bold mb-1">🟡 Yellow — Moderate Risk</div>
              <p className="text-sm text-gray-500">
                Should see a doctor soon — not immediately life-threatening.
              </p>
            </div>
            <div className="card border-l-4 border-emergency-red">
              <div className="text-emergency-red font-bold mb-1">🔴 Red — Emergency</div>
              <p className="text-sm text-gray-500">
                Requires immediate professional medical attention or emergency services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Ready to check your symptoms?
        </h2>
        <p className="text-gray-500 mb-8">
          Create a free account and get your first AI triage assessment in seconds.
        </p>
        <Link to={isAuthenticated ? "/symptom-check" : "/signup"} className="btn-primary text-base px-8 py-3">
          {isAuthenticated ? "Start Symptom Check" : "Create Free Account"}
        </Link>
      </section>
    </div>
  );
};

export default Home;
