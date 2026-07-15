// components/Footer.jsx
// Simple site footer with disclaimer and quick links

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-gray-900 mb-2">
              <span className="h-8 w-8 rounded-lg bg-emergency-red flex items-center justify-center text-white">
                ⛑️
              </span>
              AI First Aid Assistant
            </div>
            <p className="text-sm text-gray-500">
              AI-powered symptom analysis and emergency triage guidance to help you
              act quickly and confidently in a medical situation.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Quick Links</h4>
            <ul className="space-y-1.5 text-sm text-gray-500">
              <li>
                <Link to="/symptom-check" className="hover:text-primary-600">
                  Symptom Check
                </Link>
              </li>
              <li>
                <Link to="/hospitals" className="hover:text-primary-600">
                  Nearby Hospitals
                </Link>
              </li>
              <li>
                <Link to="/emergency-numbers" className="hover:text-primary-600">
                  Emergency Numbers
                </Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-primary-600">
                  Medical History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Important Disclaimer</h4>
            <p className="text-sm text-gray-500">
              This application provides general educational guidance only and is not a
              substitute for professional medical advice, diagnosis, or treatment. In a
              life-threatening emergency, call your local emergency number immediately.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-6 pt-6 text-center text-xs text-gray-400">
          © {year} AI First Aid & Emergency Triage Assistant. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
