// components/EmergencyBadge.jsx
// Displays a colored badge representing the emergency triage level

import React from "react";

const config = {
  Green: {
    label: "Low Risk",
    dot: "bg-emergency-green",
    bg: "bg-emergency-greenBg",
    text: "text-emergency-green",
    border: "border-green-200",
  },
  Yellow: {
    label: "Moderate Risk",
    dot: "bg-emergency-yellow",
    bg: "bg-emergency-yellowBg",
    text: "text-emergency-yellow",
    border: "border-yellow-200",
  },
  Red: {
    label: "Emergency",
    dot: "bg-emergency-red",
    bg: "bg-emergency-redBg",
    text: "text-emergency-red",
    border: "border-red-200",
  },
};

const EmergencyBadge = ({ level = "Green", size = "md" }) => {
  const conf = config[level] || config.Green;
  const sizeClasses =
    size === "lg" ? "text-base px-4 py-2" : "text-xs px-3 py-1.5";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-semibold border ${conf.bg} ${conf.text} ${conf.border} ${sizeClasses}`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${conf.dot} ${
          level === "Red" ? "animate-pulse-slow" : ""
        }`}
      />
      {level} · {conf.label}
    </span>
  );
};

export default EmergencyBadge;
