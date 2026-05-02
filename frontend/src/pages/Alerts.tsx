import React from "react";
import { AlertTriangle, Zap, Cloud } from "lucide-react";

export const Alerts: React.FC = () => {
  const alerts = [
    {
      type: "Pest Alert",
      title: "High Armyworm Activity Detected",
      time: "2 hours ago",
      severity: "high",
      location: "Tipur North",
      icon: AlertTriangle,
    },
    {
      type: "Weather Alert",
      title: "Heavy rainfall expected",
      time: "1 hour ago",
      severity: "medium",
      location: "Tipur Region",
      icon: Cloud,
    },
    {
      type: "System Alert",
      title: "Model prediction confidence low",
      time: "30 minutes ago",
      severity: "low",
      location: "System",
      icon: Zap,
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Alerts</h1>
      <div className="space-y-4">
        {alerts.map((alert, idx) => {
          const Icon = alert.icon;
          const severityColor = {
            high: "bg-red-50 border-red-200",
            medium: "bg-yellow-50 border-yellow-200",
            low: "bg-blue-50 border-blue-200",
          };

          return (
            <div
              key={idx}
              className={`${severityColor[alert.severity as keyof typeof severityColor]} border rounded-lg p-4 flex items-start gap-4`}
            >
              <Icon className="w-5 h-5 mt-1 flex-shrink-0 text-gray-600" />
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-500 mb-1">{alert.type}</p>
                <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{alert.location}</p>
              </div>
              <p className="text-xs text-gray-500">{alert.time}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Alerts;
