// components/ImageUpload.jsx
// Reusable image upload widget with drag-and-drop, preview, and validation

import React, { useState, useRef } from "react";

const MAX_SIZE_MB = 5;
const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const ImageUpload = ({ onImageSelect, onImageRemove }) => {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const validateAndSetFile = (file) => {
    setError("");

    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, or WEBP images are allowed.");
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`Image must be smaller than ${MAX_SIZE_MB}MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);

    onImageSelect(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    validateAndSetFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    validateAndSetFile(file);
  };

  const handleRemove = () => {
    setPreview(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
    onImageRemove && onImageRemove();
  };

  return (
    <div>
      {!preview ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
          className={`cursor-pointer border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            dragActive
              ? "border-primary-500 bg-primary-50"
              : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
          }`}
        >
          <div className="text-4xl mb-2">📷</div>
          <p className="text-sm font-medium text-gray-700">
            Click to upload or drag & drop a wound/skin photo
          </p>
          <p className="text-xs text-gray-400 mt-1">JPG, PNG, or WEBP (max {MAX_SIZE_MB}MB)</p>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Uploaded preview"
            className="max-h-64 rounded-xl border border-gray-200 object-contain"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full h-7 w-7 flex items-center justify-center text-sm shadow-md hover:bg-red-700"
            aria-label="Remove image"
          >
            ✕
          </button>
        </div>
      )}
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
};

export default ImageUpload;
