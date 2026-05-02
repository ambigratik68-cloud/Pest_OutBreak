import React, { useState, useRef } from "react";
import { Upload, Loader, Brain, AlertCircle, TrendingUp } from "lucide-react";

export const AIBrain: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleResult = {
    pathology: "CRITICAL",
    chlorophyll: "ANALYZING",
    probability: "0%",
    confidence: 0,
    message:
      "Upload a leaf photo to analyze pest risk",
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setScanning(true);

    // Simulate upload and analysis
    setTimeout(() => {
      setScanning(false);
      setUploading(false);
    }, 3000);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-cyan-600 text-xs font-semibold mb-2">
          <Brain className="w-4 h-4" />
          NEURAL CORE - V3.2
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Brain</h1>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-green-600 rounded-full"></span>
          <span className="text-sm text-gray-600 font-medium">SCAN ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* AI Assistant Chat */}
        <div className="col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-96">
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 bg-green-600 rounded-full"></span>
              <h3 className="font-semibold text-gray-900">AgriPredict Assistant</h3>
            </div>
            <p className="text-xs text-gray-500">ONLINE</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-blue-50 rounded-lg p-3 max-w-xs">
              <p className="text-sm text-gray-800 leading-relaxed">
                To avoid pest attack on rice, follow these steps: 1. Good crop care: - Use healthy
                seedlings and a resistant rice variety. - Keep the field clean by removing weeds,
                volunteer plants, and old stubble. - Maintain steady water levels and avoid sudden
                drying. - Avoid excess nitrogen fertilizer because lush growth attracts pests. 2.
                Scout often: - Walk the field every 3-4 days. - Check leaves, stems, and the base
                for eggs, larvae, hopper burn, or yellowing. - Early detection helps stop outbreaks
                quickly. 3. Try organic control first: - Spray neem oil or neem-based products on
                leaves. - Use insecticidal soap or garlic-chilli extract spray. - Use Bt spray when
                caterpillars or armyworm-type pests appear. - Keep field edges clean and protect
                natural predators. 4. Use chemical pesticides only when needed: - For severe
                infestations, use a recommended rice insecticide at the correct dose. - Good options
                include thiamethoxam, chlorantraniliprole, and lambda-cyhalothrin. - Spray carefully
                in the evening or early morning and follow the label. 5. Practical habits: - Rotate
                cultural and organic methods first, and use chemicals only when pest pressure is
                high. - Keep records of sprays and timings. - Consult your local agriculture officer
                for the right product and dose.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 p-4">
            <input
              type="text"
              placeholder="Ask the neural core..."
              className="w-full bg-gray-100 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-2">
          {/* Leaf Image Scanner */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                LEAF IMAGE SCANNER
              </h3>
              <p className="text-sm text-gray-600">Upload a leaf photo to analyze pest risk</p>
            </div>

            <div
              onClick={triggerFileInput}
              className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              {uploading ? (
                <div className="flex flex-col items-center">
                  <Loader className="w-8 h-8 text-green-600 animate-spin mb-3" />
                  <p className="text-sm text-gray-600">Analyzing image...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Upload className="w-8 h-8 text-gray-400 mb-3" />
                  <p className="text-gray-700 font-medium mb-1">
                    Click to upload or drag leaf photo
                  </p>
                  <p className="text-xs text-gray-500">Supported: JPG, PNG formats</p>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-4 gap-4">
              <ResultBox
                title="PATHOLOGY STATUS"
                value={scanning ? "SCANNING..." : "READY"}
                icon={scanning ? Loader : AlertCircle}
                color={scanning ? "blue" : "gray"}
              />
              <ResultBox
                title="CHLOROPHYLL DENSITY"
                value={scanning ? "ANALYZING..." : "—"}
                icon={Loader}
                color="blue"
              />
              <ResultBox
                title="PEST PROBABILITY"
                value={scanning ? "CALCULATING..." : "0%"}
                icon={TrendingUp}
                color={scanning ? "blue" : "gray"}
              />
              <ResultBox
                title="CONFIDENCE SCORE"
                value={scanning ? "..." : "0%"}
                icon={TrendingUp}
                color="gray"
              />
            </div>
          </div>

          {/* Neural Scan Visualization */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                NEURAL SCAN VISUALIZATION
              </h3>
              <span className="inline-block w-3 h-3 bg-green-600 rounded-full animate-pulse"></span>
            </div>

            <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center">
                <Brain className="w-12 h-12 text-gray-400 mx-auto mb-3 opacity-50" />
                <p className="text-gray-500 text-sm">
                  Upload a leaf image to see neural scan visualization
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ResultBoxProps {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const ResultBox: React.FC<ResultBoxProps> = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-50",
    green: "text-green-600 bg-green-50",
    gray: "text-gray-600 bg-gray-50",
  };

  return (
    <div className={`p-4 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
      <p className="text-xs font-semibold mb-2">{title}</p>
      <div className="flex items-end gap-2">
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default AIBrain;
