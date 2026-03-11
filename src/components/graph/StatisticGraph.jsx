import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useState } from "react";

const monthlyData = [
  { month: "Jan", target: 180, actual: 40 },
  { month: "Feb", target: 190, actual: 30 },
  { month: "Mar", target: 170, actual: 50 },
  { month: "Apr", target: 160, actual: 40 },
  { month: "May", target: 175, actual: 55 },
  { month: "Jun", target: 165, actual: 40 },
  { month: "Jul", target: 170, actual: 70 },
  { month: "Aug", target: 205, actual: 100 },
  { month: "Sep", target: 230, actual: 110 },
  { month: "Oct", target: 210, actual: 120 },
  { month: "Nov", target: 240, actual: 150 },
  { month: "Dec", target: 235, actual: 140 },
];

export default function StatisticsCard() {
  const [activeTab, setActiveTab] = useState("Monthly");

  return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-gray-700 p-6 sm:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          {/* Title Section */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              Statistics
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Target you’ve set for each month
            </p>
          </div>

          {/* Segmented Control */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-1 flex">
            {["Monthly", "Quarterly", "Annually"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 
                  ${
                    activeTab === tab
                      ? "bg-white dark:bg-gray-600 shadow text-gray-800 dark:text-white"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-[300px] sm:h-[350px] md:h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="targetFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.05} />
                </linearGradient>

                <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A5B4FC" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#A5B4FC" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#E5E7EB"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6B7280", fontSize: 13 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6B7280", fontSize: 13 }}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E5E7EB",
                  fontSize: "13px",
                }}
              />

              <Area
                type="monotone"
                dataKey="target"
                stroke="#4F46E5"
                strokeWidth={2.5}
                fill="url(#targetFill)"
              />

              <Area
                type="monotone"
                dataKey="actual"
                stroke="#93C5FD"
                strokeWidth={2.5}
                fill="url(#actualFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    
  );
}