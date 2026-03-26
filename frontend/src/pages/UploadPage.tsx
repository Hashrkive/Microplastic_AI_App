import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Loader2, AlertCircle, Droplets, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UploadPage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [sampleType, setSampleType] = useState<"soil" | "water">("water");
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputImageUrl, setOutputImageUrl] = useState<string | null>(null);
  const [detectionCount, setDetectionCount] = useState<number | null>(null);
  const [types, setTypes] = useState<any>(null);
  const [report, setReport] = useState<string | null>(null);
  {report && (
  <div className="mt-4 p-4 border rounded bg-yellow-50">
    <h2 className="text-lg font-semibold text-black">
      Soil Analysis
    </h2>
    <p className="text-sm mt-1 text-black">
      {report}
    </p>
  </div>
)}
  const fileRef = useRef<File | null>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }
    setError(null);
    setOutputImageUrl(null);
    setDetectionCount(null);
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    fileRef.current = file;
    setReport(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const handleAnalyze = async () => {
    if (!fileRef.current) return;

    setAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("image", fileRef.current);

      const response = await fetch("http://127.0.0.1:5000/detect", {
        method: "POST",
        body: formData,
      });

const data = await response.json();
// store type classification
setTypes(data.types);

// ✅ Set detection count
setDetectionCount(data.count);

// ✅ Show processed image
setOutputImageUrl(`http://127.0.0.1:5000/${data.image}`);

// ✅ NEW: Soil analysis report
if (data.level && data.advice) {
  setReport(`${data.level} → ${data.advice}`);
}

    } catch (err) {
      console.error(err);
      setError("Backend error. Check if Flask server is running.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold">Upload & Detection</h1>

      <div className="flex gap-3">
        {(["water", "soil"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setSampleType(t)}
            className={`px-4 py-2 rounded ${
              sampleType === t ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Upload Area */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border p-4 min-h-[300px] flex items-center justify-center"
        >
          {imageUrl ? (
            <img src={imageUrl} className="max-h-[300px]" />
          ) : (
            <label className="cursor-pointer">
              Upload Image
              <input
                id="fileInput"
                type="file"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] && handleFile(e.target.files[0])
                }
              />
            </label>
          )}
        </div>

        {/* Results */}
        <div>

          {error && <p className="text-red-500">{error}</p>}

          {imageUrl && (
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="bg-blue-500 text-white px-4 py-2"
            >
              {analyzing ? "Processing..." : "Analyze"}
            </button>
          )}

          {/* ✅ REAL RESULT */}
          {detectionCount !== null && (
            <div className="mt-4 p-4 border rounded">
              <h2 className="text-xl font-bold text-green-500">
                Total Microplastics: {detectionCount}
              </h2>
            </div>
          )}
          {types && (
  <div className="mt-4 grid grid-cols-3 gap-3">
    {Object.entries(types).map(([type, count]) => (
      <div key={type} className="p-3 border rounded text-center">
        <p className="font-bold text-blue-500">{type}</p>
        <p className="text-lg">{count as number}</p>
      </div>
    ))}
  </div>
)}

          {/* ✅ OUTPUT IMAGE */}
          {outputImageUrl && (
            <img
              src={outputImageUrl}
              className="mt-4 border rounded"
            />
          )}

        </div>
      </div>
    </div>
  );
}