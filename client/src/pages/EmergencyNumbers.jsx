// pages/EmergencyNumbers.jsx
// Static reference page listing common emergency numbers by country/category

import React, { useState } from "react";

const countryNumbers = [
  { country: "United States / Canada", police: "911", ambulance: "911", fire: "911" },
  { country: "United Kingdom", police: "999", ambulance: "999", fire: "999" },
  { country: "India", police: "112", ambulance: "108", fire: "101" },
  { country: "European Union", police: "112", ambulance: "112", fire: "112" },
  { country: "Australia", police: "000", ambulance: "000", fire: "000" },
  { country: "Japan", police: "110", ambulance: "119", fire: "119" },
  { country: "China", police: "110", ambulance: "120", fire: "119" },
  { country: "Brazil", police: "190", ambulance: "192", fire: "193" },
  { country: "South Africa", police: "10111", ambulance: "10177", fire: "10177" },
];

const helplines = [
  { title: "Poison Control (US)", number: "1-800-222-1222" },
  { title: "Suicide & Crisis Lifeline (US)", number: "988" },
  { title: "Domestic Violence Hotline (US)", number: "1-800-799-7233" },
];

const EmergencyNumbers = () => {
  const [search, setSearch] = useState("");

  const filtered = countryNumbers.filter((c) =>
    c.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">🚨 Emergency Numbers</h1>
        <p className="text-gray-500 mt-2">
          Quick access to emergency contact numbers by country. Save these for quick reference.
        </p>
      </div>

      <div className="bg-emergency-redBg border border-emergency-red text-emergency-red rounded-xl px-5 py-4 mb-8 text-center">
        <p className="font-bold">If you are in immediate danger, call your local emergency number now.</p>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-sm"
        />
      </div>

      <div className="overflow-x-auto card mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-200">
              <th className="py-2 pr-4">Country / Region</th>
              <th className="py-2 pr-4">Police</th>
              <th className="py-2 pr-4">Ambulance</th>
              <th className="py-2 pr-4">Fire</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.country} className="border-b border-gray-100 last:border-0">
                <td className="py-3 pr-4 font-medium text-gray-900">{c.country}</td>
                <td className="py-3 pr-4">{c.police}</td>
                <td className="py-3 pr-4">{c.ambulance}</td>
                <td className="py-3 pr-4">{c.fire}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-gray-400">
                  No matching country found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-4">Specialized Helplines</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {helplines.map((h) => (
          <div key={h.title} className="card text-center">
            <p className="text-sm text-gray-500">{h.title}</p>
            <p className="text-xl font-bold text-primary-600 mt-1">{h.number}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-8 text-center">
        Numbers are provided for general reference and may change. Always verify your local
        emergency number if unsure.
      </p>
    </div>
  );
};

export default EmergencyNumbers;
