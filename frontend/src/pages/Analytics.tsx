import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export const Analytics: React.FC = () => {
  const pestDistribution = [
    { name: "Aphid", count: 35 },
    { name: "Armyworm", count: 28 },
    { name: "Locust", count: 22 },
    { name: "Whitefly", count: 15 },
  ];

  const predictionAccuracy = [
    { week: "Week 1", accuracy: 78 },
    { week: "Week 2", accuracy: 82 },
    { week: "Week 3", accuracy: 85 },
    { week: "Week 4", accuracy: 88 },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics</h1>

      <div className="grid grid-cols-2 gap-6">
        {/* Pest Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Pest Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pestDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Prediction Accuracy Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Model Accuracy Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={predictionAccuracy}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#10b981"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div className="bg-green-50 rounded-lg p-6 border border-green-100">
          <p className="text-sm text-gray-600 mb-2">Total Predictions</p>
          <p className="text-3xl font-bold text-green-600">1,242</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
          <p className="text-sm text-gray-600 mb-2">Alerts Generated</p>
          <p className="text-3xl font-bold text-blue-600">156</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-6 border border-purple-100">
          <p className="text-sm text-gray-600 mb-2">Model Confidence</p>
          <p className="text-3xl font-bold text-purple-600">87%</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
