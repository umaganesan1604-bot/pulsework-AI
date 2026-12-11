
import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";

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

    if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
      setError("Please select JPG, JPEG or PNG.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size should be less than 5 MB.");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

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
    try {
      setLoading(true);
      setError("");
      setResult(null);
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
        throw new Error(data.message || "Detection failed");
      }

      setResult(data.result);

      if (data.result.isPothole) {
        setPotholeId(`POT-${Date.now()}`);
        setStatus("Pothole detected successfully");
      } else {
        setStatus("No pothole detected");
      }
    } catch (err) {
      setError(err.message || "Detection failed");
      setStatus("Detection failed");
    } finally {
      setLoading(false);
    }
  }

  async function saveReport() {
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
      window.dispatchEvent(new Event("potholeUpdated"));
    } catch (err) {
      setError(err.message || "Unable to save report");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <div className="min-h-screen bg-[#F8F6FC] p-4 sm:p-6 lg:p-8">

      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Pothole Detection
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Upload a road image and let Gemini AI identify potholes.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-5 sm:p-7">

          <h2 className="text-lg font-bold text-gray-800 mb-2">
            Upload Road Image
          </h2>

          <p className="text-sm text-gray-500 mb-5">
            Supported formats: JPG and PNG. Maximum size: 5 MB.
          </p>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-300 rounded-xl bg-[#FAF8FF] p-7 sm:p-10 cursor-pointer hover:bg-purple-50 hover:border-purple-500 transition">
            <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center text-3xl mb-3">
              📷
            </div>

            <span className="font-semibold text-purple-700">
              Choose an image
            </span>

            <span className="text-xs text-gray-400 mt-2">
              Click here to browse your files
            </span>

            <input
              type="file"
              accept="image/jpeg,image/png"
              onChange={uploadImage}
              className="hidden"
            />
          </label>

          {/* Image Preview */}
          {preview && (
            <div className="mt-6">
              <h3 className="font-semibold text-gray-700 mb-3">
                Image Preview
              </h3>

              <img
                src={preview}
                alt="Road preview"
                className="w-full max-w-md h-64 object-cover rounded-xl border border-purple-100"
              />
            </div>
          )}

          {/* Status */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-gray-600">
              Status:
            </span>
            <span className="text-sm text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
              {status}
            </span>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          {/* Detect Button */}
          <Button
            onClick={detectPothole}
            disabled={!image || loading || saving}
            className="mt-6 w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-7 py-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Analyzing Image..." : "✨ Detect Pothole"}
          </Button>
        </div>

        {/* Detection Result */}
        {result && (
          <div className="mt-7 bg-white rounded-2xl shadow-sm border border-purple-100 p-5 sm:p-7">

            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                AI Detection Result
              </h2>

              <span className={`text-sm font-semibold px-4 py-2 rounded-full ${
                result.isPothole
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-700"
              }`}>
                {result.isPothole ? "Pothole Detected" : "No Pothole"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="bg-[#F8F6FC] rounded-xl p-4">
                <p className="text-sm text-gray-500">Severity</p>
                <p className="text-lg font-bold text-purple-700 mt-1">
                  {result.severity || "Not applicable"}
                </p>
              </div>

              <div className="bg-[#F8F6FC] rounded-xl p-4">
                <p className="text-sm text-gray-500">Confidence</p>
                <p className="text-lg font-bold text-purple-700 mt-1">
                  {result.confidence}%
                </p>
              </div>

            </div>

            <div className="mt-5">
              <h3 className="font-semibold text-gray-800 mb-2">
                Description
              </h3>
              <p className="text-sm text-gray-600 leading-6">
                {result.description}
              </p>
            </div>

            {result.impacts?.length > 0 && (
              <div className="mt-5">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Possible Impacts
                </h3>

                <ul className="space-y-2">
                  {result.impacts.map((impact, index) => (
                    <li key={index} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-purple-600">•</span>
                      {impact}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 bg-purple-50 rounded-xl p-4">
              <h3 className="font-semibold text-purple-800 mb-2">
                Repair Suggestion
              </h3>
              <p className="text-sm text-gray-600 leading-6">
                {result.repairSuggestion}
              </p>
            </div>

            {/* Save Report */}
            {result.isPothole && (
              <div className="mt-7 border-t border-purple-100 pt-6">

                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Save Pothole Report
                </h2>

                <p className="text-sm text-gray-500 mb-5">
                  Enter the road location to save this detection.
                </p>

                <div className="space-y-4">

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pothole ID
                    </label>

                    <input
                      value={potholeId}
                      readOnly
                      className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Location
                    </label>

                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter road or location name"
                      disabled={saved}
                      className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300 disabled:bg-gray-100"
                    />
                  </div>

                  <Button
                    onClick={saveReport}
                    disabled={saving || saved}
                    className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-7 py-3 rounded-xl disabled:opacity-50"
                  >
                    {saving
                      ? "Saving Report..."
                      : saved
                      ? "✓ Report Saved"
                      : "Save Report"}
                  </Button>

                  {saved && (
                    <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg">
                      ✓ Pothole report successfully saved!
                    </p>
                  )}

                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default PotholeDetection;
