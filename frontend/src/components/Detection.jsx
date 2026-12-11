
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://pulsework-ai-j5sx.onrender.com";

function PotholeDetection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("Waiting for image");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [location, setLocation] = useState("");
  const [potholeId, setPotholeId] = useState("");
  const [saved, setSaved] = useState(false);

  function uploadImage(event) {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please select a JPG, JPEG or PNG image.");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setImage(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setPotholeId("");
    setLocation("");
    setSaved(false);
    setError("");
    setStatus("Image uploaded successfully");
  }

  async function detectPothole() {
    if (!image) {
      setError("Please upload an image first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);
      setSaved(false);
      setStatus("Analyzing image with Gemini AI...");

      const formData = new FormData();
      formData.append("image", image);

      const response = await fetch(
        `${API_BASE_URL}/api/ai/detect`,
        {
          method: "POST",
          credentials: "include",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image detection failed");
      }

      setResult(data.result);

      if (data.result.isPothole) {
        setPotholeId(`POT-${Date.now()}`);
        setStatus("Pothole detected successfully");
      } else {
        setStatus("No pothole detected");
      }

    } catch (err) {
      console.error("Detection error:", err);
      setError(err.message || "Unable to analyze image");
      setStatus("Detection failed");
    } finally {
      setLoading(false);
    }
  }

  async function saveReport() {
    if (!result || !result.isPothole || !image) {
      setError("Please detect a pothole before saving.");
      return;
    }

    if (!location.trim()) {
      setError("Please enter the pothole location.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("file", image);
      formData.append("potholeId", potholeId);
      formData.append("location", location.trim());
      formData.append("severity", result.severity);
      formData.append("status", "Pending");
      formData.append("description", result.description);
      formData.append("detectedDate", new Date().toISOString());

      const response = await fetch(
        `${API_BASE_URL}/api/pothole`,
        {
          method: "POST",
          credentials: "include",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save report");
      }

      setSaved(true);
      setStatus("Pothole report saved successfully");

      // Refresh dashboard/report data if those pages listen to this event
      window.dispatchEvent(new Event("potholeUpdated"));

    } catch (err) {
      console.error("Save report error:", err);
      setError(err.message || "Unable to save report");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        Pothole Detection
      </h2>

      {/* Image Upload */}
      <input
        type="file"
        accept="image/jpeg,image/png"
        onChange={uploadImage}
        className="block w-full text-sm"
      />

      {/* Image Preview */}
      {preview && (
        <img
          src={preview}
          alt="Uploaded road"
          className="w-64 h-48 object-cover rounded-lg mt-4 border"
        />
      )}

      <p className="mt-3 text-gray-600">
        Status: {status}
      </p>

      {error && (
        <p className="mt-3 text-red-600">
          {error}
        </p>
      )}

      {/* Detect Button */}
      <Button
        className="mt-4"
        onClick={detectPothole}
        disabled={!image || loading || saving}
      >
        {loading ? "Analyzing..." : "Detect Pothole"}
      </Button>

      {/* Gemini Result */}
      {result && (
        <div className="mt-6 p-5 rounded-xl border border-purple-200 bg-purple-50">
          <h3 className="text-lg font-bold mb-3">
            Gemini AI Detection Result
          </h3>

          <p className="mb-2">
            <strong>Pothole detected:</strong>{" "}
            {result.isPothole ? "Yes" : "No"}
          </p>

          <p className="mb-2">
            <strong>Severity:</strong>{" "}
            {result.severity || "Not applicable"}
          </p>

          <p className="mb-2">
            <strong>Confidence:</strong>{" "}
            {result.confidence}%
          </p>

          <p className="mb-3">
            <strong>Description:</strong>{" "}
            {result.description}
          </p>

          {result.impacts?.length > 0 && (
            <>
              <h4 className="font-semibold mb-2">
                Possible Impacts
              </h4>

              <ul className="list-disc pl-5 mb-3">
                {result.impacts.map((impact, index) => (
                  <li key={index}>{impact}</li>
                ))}
              </ul>
            </>
          )}

          <h4 className="font-semibold mb-2">
            Repair Suggestion
          </h4>

          <p>{result.repairSuggestion}</p>

          {/* Save Report Section */}
          {result.isPothole && (
            <div className="mt-6 border-t border-purple-200 pt-4">
              <h3 className="text-lg font-bold mb-3">
                Save Pothole Report
              </h3>

              <div className="mb-3">
                <label className="block font-medium mb-1">
                  Pothole ID
                </label>

                <input
                  type="text"
                  value={potholeId}
                  readOnly
                  className="w-full p-2 border rounded-lg bg-gray-100"
                />
              </div>

              <div className="mb-4">
                <label className="block font-medium mb-1">
                  Location
                </label>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter road/location name"
                  className="w-full p-2 border rounded-lg"
                  disabled={saved}
                />
              </div>

              <Button
                onClick={saveReport}
                disabled={saving || saved}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                {saving
                  ? "Saving Report..."
                  : saved
                    ? "Report Saved"
                    : "Save Report"}
              </Button>

              {saved && (
                <p className="mt-3 text-green-700 font-medium">
                  Pothole report successfully saved to MongoDB!
                </p>
              )}
            </div>
          )}

          {!result.isPothole && (
            <p className="mt-4 text-orange-700 font-medium">
              No pothole detected. Report cannot be saved.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default PotholeDetection;
