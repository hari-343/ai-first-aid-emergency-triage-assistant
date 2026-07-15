// pages/Profile.jsx
// Allows the user to view and update their profile & medical information

import React, { useEffect, useState } from "react";
import { getProfileApi, updateProfileApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

const Profile = () => {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await getProfileApi();
        setFormData(data);
      } catch (err) {
        setMessage({ type: "error", text: "Failed to load profile." });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const payload = { ...formData };
      if (newPassword) {
        payload.password = newPassword;
      }
      const { data } = await updateProfileApi(payload);
      setMessage({ type: "success", text: "Profile updated successfully!" });
      setNewPassword("");

      // Update the auth context / localStorage with fresh name (used in navbar)
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const updatedUser = { ...storedUser, name: data.name };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to update profile.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader size="lg" text="Loading profile..." />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
      <p className="text-gray-500 mb-8">
        Keep your medical information up to date for more accurate AI assessments.
      </p>

      {message.text && (
        <div
          className={`rounded-lg px-4 py-3 mb-6 text-sm border ${
            message.type === "success"
              ? "bg-green-50 border-green-200 text-green-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="label-text">Full Name</label>
            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Email (cannot be changed)</label>
            <input value={formData.email || ""} disabled className="input-field bg-gray-100" />
          </div>
          <div>
            <label className="label-text">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Gender</label>
            <select
              name="gender"
              value={formData.gender || "prefer_not_to_say"}
              onChange={handleChange}
              className="input-field"
            >
              <option value="prefer_not_to_say">Prefer not to say</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="label-text">Phone Number</label>
            <input
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Blood Group</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup || "unknown"}
              onChange={handleChange}
              className="input-field"
            >
              {["unknown", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label-text">Known Allergies</label>
          <textarea
            name="allergies"
            rows={2}
            value={formData.allergies || ""}
            onChange={handleChange}
            className="input-field resize-none"
            placeholder="e.g. Penicillin, peanuts..."
          />
        </div>

        <div>
          <label className="label-text">Chronic Conditions</label>
          <textarea
            name="chronicConditions"
            rows={2}
            value={formData.chronicConditions || ""}
            onChange={handleChange}
            className="input-field resize-none"
            placeholder="e.g. Diabetes, hypertension, asthma..."
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="label-text">Emergency Contact Name</label>
            <input
              name="emergencyContactName"
              value={formData.emergencyContactName || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Emergency Contact Phone</label>
            <input
              name="emergencyContactPhone"
              value={formData.emergencyContactPhone || ""}
              onChange={handleChange}
              className="input-field"
            />
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <label className="label-text">Change Password (optional)</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="input-field"
            placeholder="Leave blank to keep current password"
          />
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
