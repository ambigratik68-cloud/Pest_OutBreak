import React, { useState, useEffect } from "react";
import {
  Cloud,
  Droplets,
  Wind,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Sprout,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { getLiveWeather, LiveWeatherResponse, CropRecommendation } from "../api/service";

export const Dashboard: React.FC = () => {
  const [liveData, setLiveData] = useState<LiveWeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      setRefreshing(true);
      let lat: number | undefined;
      let lng: number | undefined;

      const getPosition = (): Promise<GeolocationPosition> => {
        return new Promise((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error("Geolocation not supported"));
          } else {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
          }
        });
      };

      try {
        const position = await getPosition();
        lat = position.coords.latitude;
        lng = position.coords.longitude;
      } catch (err) {
        console.warn("Could not get user location, falling back to default.", err);
      }

      const data = await getLiveWeather(lat, lng);
      setLiveData(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch live weather data. Make sure backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh every 10 minutes
    const interval = setInterval(fetchData, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4"></div>
          <p className="text-gray-600">Loading live weather data for Karnataka...</p>
        </div>
      </div>
    );
  }

  if (error || !liveData) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-3" />
        <h3 className="font-semibold text-gray-900 mb-2">Error Loading Data</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={fetchData}
          className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  const { pest_prediction } = liveData;

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-green-600 text-sm font-semibold mb-2">
              <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
              LIVE DATA - KARNATAKA
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Pest Intelligence Dashboard
            </h1>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{liveData.location}</span>
          <span className="text-gray-400">•</span>
          <span className="capitalize">{liveData.description}</span>
        </div>
      </div>

      {/* Live Weather Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <WeatherCard
          icon={Cloud}
          label="Temperature"
          value={`${liveData.temperature.toFixed(1)}°C`}
        />
        <WeatherCard
          icon={Droplets}
          label="Humidity"
          value={`${liveData.humidity}%`}
          sublabel="RELATIVE"
        />
        <WeatherCard
          icon={Cloud}
          label="Rainfall"
          value={`${liveData.rainfall.toFixed(1)} mm`}
          sublabel="LAST HOUR"
        />
        <WeatherCard
          icon={Wind}
          label="Wind Speed"
          value={`${liveData.wind.toFixed(1)} km/h`}
          sublabel="SURFACE"
        />
      </div>

      {/* Pest Risk & Crop Recommendation */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Pest Risk */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-sm p-6 border border-red-100">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            PEST RISK LEVEL
          </h3>
          <div
            className={`text-5xl font-bold mb-4 ${
              pest_prediction.risk === "HIGH"
                ? "text-red-600"
                : pest_prediction.risk === "MEDIUM"
                ? "text-orange-600"
                : "text-green-600"
            }`}
          >
            {pest_prediction.risk}
          </div>
          <p className="text-gray-700 font-medium mb-2">{pest_prediction.pest}</p>
          <p className="text-sm text-gray-600 mb-4">{pest_prediction.scientific}</p>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Model Confidence</span>
              <span className="font-semibold">{pest_prediction.confidence}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  pest_prediction.risk === "HIGH"
                    ? "bg-red-600"
                    : pest_prediction.risk === "MEDIUM"
                    ? "bg-orange-600"
                    : "bg-green-600"
                }`}
                style={{ width: `${pest_prediction.confidence}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Top Crop Recommendation */}
        {liveData.crops_suggested.length > 0 && (
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-sm p-6 border border-green-100">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-green-600" />
              TOP CROP RECOMMENDED
            </h3>
            <div className="mb-4">
              <p className="text-3xl font-bold text-green-700 mb-2">
                {liveData.crops_suggested[0].crop}
              </p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  liveData.crops_suggested[0].suitability === "Excellent"
                    ? "bg-green-200 text-green-800"
                    : "bg-yellow-200 text-yellow-800"
                }`}
              >
                {liveData.crops_suggested[0].suitability}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-gray-600">Temp Range</p>
                <p className="font-semibold text-gray-900">
                  {liveData.crops_suggested[0].temperature_range}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Humidity Range</p>
                <p className="font-semibold text-gray-900">
                  {liveData.crops_suggested[0].humidity_range}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Pest Risk</p>
                <p
                  className={`font-semibold ${
                    liveData.crops_suggested[0].pest_risk === "High"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {liveData.crops_suggested[0].pest_risk}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Recommendation */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-sm p-6 border border-blue-100">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            MANAGEMENT ADVICE
          </h3>
          <p className="text-gray-700 text-sm mb-4">{pest_prediction.recommendation}</p>
          {liveData.crops_suggested.length > 0 && (
            <div className="bg-white rounded-lg p-3 text-sm">
              <p className="text-gray-600 mb-1">For {liveData.crops_suggested[0].crop}</p>
              <p className="font-semibold text-gray-900">
                {liveData.crops_suggested[0].management}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* All Suitable Crops */}
      {liveData.crops_suggested.length > 1 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-green-600" />
            ALL SUITABLE CROPS FOR CURRENT CONDITIONS
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {liveData.crops_suggested.map((crop, idx) => (
              <CropCard key={idx} crop={crop} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface WeatherCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sublabel?: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({
  icon: Icon,
  label,
  value,
  sublabel,
}) => (
  <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
    <div className="flex items-start justify-between mb-3">
      <Icon className="w-6 h-6 text-gray-400" />
      {sublabel && <span className="text-xs text-gray-500 font-medium">{sublabel}</span>}
    </div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
  </div>
);

const CropCard: React.FC<{ crop: CropRecommendation }> = ({ crop }) => (
  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-100">
    <div className="flex items-start justify-between mb-3">
      <h4 className="font-semibold text-gray-900">{crop.crop}</h4>
      <span
        className={`px-2 py-1 rounded-full text-xs font-semibold ${
          crop.suitability === "Excellent"
            ? "bg-green-200 text-green-800"
            : "bg-yellow-200 text-yellow-800"
        }`}
      >
        {crop.suitability}
      </span>
    </div>
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600">Temperature</span>
        <span className="font-semibold text-gray-900">{crop.temperature_range}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Humidity</span>
        <span className="font-semibold text-gray-900">{crop.humidity_range}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Pest Risk</span>
        <span
          className={`font-semibold ${
            crop.pest_risk === "High" ? "text-red-600" : "text-yellow-600"
          }`}
        >
          {crop.pest_risk}
        </span>
      </div>
      <p className="text-xs text-gray-600 pt-2 border-t border-green-200">
        {crop.management}
      </p>
    </div>
  </div>
);

export default Dashboard;
