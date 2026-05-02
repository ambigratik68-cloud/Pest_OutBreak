import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface WeatherInput {
  temperature: number;
  humidity: number;
  rainfall: number;
  wind: number;
  location?: string;
  lat?: number;
  lng?: number;
}

export interface PredictionResult {
  pest: string;
  scientific: string;
  pest_key: string;
  risk: string;
  confidence: number;
  recommendation: string;
  timestamp: string;
}

export interface CropRecommendation {
  crop: string;
  suitability: string;
  temperature_range: string;
  humidity_range: string;
  pest_risk: string;
  management: string;
}

export interface LiveWeatherResponse {
  location: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  wind: number;
  description: string;
  crops_suggested: CropRecommendation[];
  pest_prediction: PredictionResult;
}

export const predictPest = async (weather: WeatherInput): Promise<PredictionResult> => {
  const response = await api.post("/predict", weather);
  return response.data;
};

export const getHistory = async (limit: number = 10): Promise<PredictionResult[]> => {
  const response = await api.get("/history", { params: { limit } });
  return response.data;
};

export const getLiveWeather = async (lat?: number, lng?: number): Promise<LiveWeatherResponse> => {
  const params: Record<string, number> = {};
  if (lat !== undefined && lng !== undefined) {
    params.lat = lat;
    params.lng = lng;
  }
  const response = await api.get("/live-weather", { params });
  return response.data;
};

export default api;
