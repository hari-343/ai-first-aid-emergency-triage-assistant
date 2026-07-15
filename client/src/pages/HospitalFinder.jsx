// pages/HospitalFinder.jsx
// Finds nearby hospitals using the browser's Geolocation API + OpenStreetMap Overpass API
// (No API key required - uses free public OpenStreetMap data)

import React, { useState } from "react";
import Loader from "../components/Loader";

const HospitalFinder = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [coords, setCoords] = useState(null);

  const findHospitals = () => {
    setError("");
    setLoading(true);
    setSearched(true);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });

        try {
          // Query Overpass API for hospitals within ~5km radius
          const query = `
            [out:json][timeout:25];
            (
              node["amenity"="hospital"](around:5000,${latitude},${longitude});
              way["amenity"="hospital"](around:5000,${latitude},${longitude});
            );
            out center 20;
          `;

          const response = await fetch("https://overpass-api.de/api/interpreter", {
            method: "POST",
            body: query,
          });

          if (!response.ok) throw new Error("Failed to fetch hospital data");

          const data = await response.json();

          const results = data.elements
            .map((el) => {
              const lat = el.lat || el.center?.lat;
              const lon = el.lon || el.center?.lon;
              return {
                id: el.id,
                name: el.tags?.name || "Unnamed Hospital",
                address:
                  el.tags?.["addr:street"]
                    ? `${el.tags["addr:street"]}, ${el.tags["addr:city"] || ""}`
                    : "Address not available",
                phone: el.tags?.phone || el.tags?.["contact:phone"] || null,
                lat,
                lon,
              };
            })
            .filter((h) => h.lat && h.lon);

          setHospitals(results);
        } catch (err) {
          setError("Could not fetch nearby hospitals. Please try again later.");
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        setError(
          "Unable to access your location. Please allow location access and try again."
        );
        setLoading(false);
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">🏥 Find Nearby Hospitals</h1>
        <p className="text-gray-500 mt-2">
          We'll use your device's location to find hospitals within 5km of you.
        </p>
      </div>

      <div className="text-center mb-8">
        <button onClick={findHospitals} disabled={loading} className="btn-primary text-base px-8 py-3">
          {loading ? "Searching..." : "📍 Find Hospitals Near Me"}
        </button>
      </div>

      {loading && <Loader size="lg" text="Locating nearby hospitals..." />}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-6 text-center">
          {error}
        </div>
      )}

      {!loading && searched && !error && hospitals.length === 0 && (
        <p className="text-center text-gray-500">
          No hospitals found nearby in the OpenStreetMap database. Try calling local emergency
          services for directions to the nearest hospital.
        </p>
      )}

      <div className="space-y-3">
        {hospitals.map((h) => (
          <div key={h.id} className="card flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-gray-900">{h.name}</p>
              <p className="text-sm text-gray-500 mt-0.5">{h.address}</p>
              {h.phone && <p className="text-sm text-gray-500">📞 {h.phone}</p>}
            </div>
            <a
              href={`https://www.openstreetmap.org/directions?from=${coords?.latitude},${coords?.longitude}&to=${h.lat},${h.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm"
            >
              Get Directions →
            </a>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 mt-8 text-center">
        Hospital data provided by OpenStreetMap contributors. Availability and accuracy may vary —
        please call ahead if possible.
      </p>
    </div>
  );
};

export default HospitalFinder;
