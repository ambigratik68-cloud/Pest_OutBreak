import React, { useState, useRef } from "react";
import {
  Upload,
  AlertTriangle,
  Sprout,
  Droplet,
  Wind,
  Loader,
} from "lucide-react";
import { predictPest, PredictionResult } from "../api/service";

export const Prediction: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [weatherData, setWeatherData] = useState({
    temperature: 22.94,
    humidity: 78,
    rainfall: 0,
    wind: 5.004,
  });
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const result = await predictPest(weatherData);
      // In a real app, would call model with crop-specific data
      setPredictions([result]);
    } catch (err) {
      console.error("Prediction error:", err);
    }
    setLoading(false);
  };

  const pests = [
    {
      name: "Aphid",
      scientific: "aphid spp.",
      risk: "medium",
      confidence: 36,
      image: "🐛",
      recommendation:
        "Monitor for aphid infestation. Apply preventive measures if conditions favor pest development.",
      organicControl: ["Neem oil spray", "Insecticidal soap", "Garlic-chilli extract"],
      inorganicControl: ["Imidacloprid", "Thiamethoxam", "Pyrethroid spray"],
    },
    {
      name: "Armyworm",
      scientific: "armyworm spp.",
      risk: "medium",
      confidence: 24,
      image: "🐛",
      recommendation:
        "Monitor for armyworm infestation. Apply preventive measures if conditions favor pest development.",
      organicControl: [
        "Bacillus thuringiensis (Bt)",
        "Neem-based foliar spray",
        "Diatomaceous earth",
      ],
      inorganicControl: [
        "Chlorantraniliprole",
        "Spinosad",
        "Lambda-cyhalothrin",
      ],
    },
  ];

  const currentWeather = {
    temperature: "22.94°C",
    humidity: "78%",
    rainfall: "0mm",
    wind: "5.004 km/h",
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-green-600 text-xs font-semibold mb-2">
          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
          DATA SOURCE - LIVE WEATHER API
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Crop-Based Pest Prediction</h1>
        <p className="text-gray-600">
          Select your crop type to see which pests are most likely to attack based on current
          weather conditions and ML analysis.
        </p>
      </div>

      {/* Crop Selection */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-3">SELECT CROP</label>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option>Wheat</option>
          <option>Rice</option>
          <option>Corn</option>
          <option>Sugarcane</option>
          <option>Cotton</option>
        </select>
      </div>

      {/* Pest Prediction Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {pests.map((pest, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-4xl mb-2">{pest.image}</div>
                <h3 className="text-xl font-bold text-gray-900">{pest.name}</h3>
                <p className="text-xs text-gray-500">{pest.scientific}</p>
              </div>
              <div className="text-right">
                <span className="inline-block px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-medium capitalize">
                  {pest.risk}
                </span>
              </div>
            </div>

            {/* Prediction Details */}
            <div className="space-y-2 mb-6 pb-6 border-b border-gray-100">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Confidence Score</span>
                <span className="font-semibold text-gray-900">{pest.confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Temperature input</span>
                <span className="font-semibold text-gray-900">{currentWeather.temperature}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Humidity input</span>
                <span className="font-semibold text-gray-900">{currentWeather.humidity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Crop Type</span>
                <span className="font-semibold text-gray-900">{selectedCrop}</span>
              </div>
            </div>

            {/* Recommendation */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                RECOMMENDED ACTION
              </h4>
              <p className="text-sm text-gray-700">{pest.recommendation}</p>
            </div>

            {/* Control Methods */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="text-xs font-semibold text-gray-900 mb-2 text-green-700">
                  ORGANIC CONTROL
                </h5>
                <ul className="space-y-1">
                  {pest.organicControl.map((item, i) => (
                    <li key={i} className="text-xs text-gray-600 flex items-center gap-2">
                      <span className="text-green-600">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-gray-900 mb-2 text-red-700">
                  INORGANIC CONTROL
                </h5>
                <ul className="space-y-1">
                  {pest.inorganicControl.map((item, i) => (
                    <li key={i} className="text-xs text-gray-600 flex items-center gap-2">
                      <span className="text-red-600">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Current Weather Conditions */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">CURRENT WEATHER CONDITIONS</h3>
        <div className="grid grid-cols-4 gap-8">
          <div>
            <p className="text-sm text-gray-600 mb-2">Temperature</p>
            <p className="text-3xl font-bold text-gray-900">{currentWeather.temperature}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Humidity</p>
            <p className="text-3xl font-bold text-gray-900">{currentWeather.humidity}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Rainfall</p>
            <p className="text-3xl font-bold text-gray-900">{currentWeather.rainfall}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Wind Speed</p>
            <p className="text-3xl font-bold text-gray-900">{currentWeather.wind}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
