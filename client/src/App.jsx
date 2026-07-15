// App.jsx
// Root component - defines the app layout and all client-side routes

import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import SymptomForm from "./pages/SymptomForm";
import DiagnosisResult from "./pages/DiagnosisResult";
import History from "./pages/History";
import HospitalFinder from "./pages/HospitalFinder";
import EmergencyNumbers from "./pages/EmergencyNumbers";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/emergency-numbers" element={<EmergencyNumbers />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/symptom-check"
            element={
              <ProtectedRoute>
                <SymptomForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/diagnosis/:id"
            element={
              <ProtectedRoute>
                <DiagnosisResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          {/* Reuses DiagnosisResult to view a single historical report */}
          <Route
            path="/history/:id"
            element={
              <ProtectedRoute>
                <DiagnosisResult />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospitals"
            element={
              <ProtectedRoute>
                <HospitalFinder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
