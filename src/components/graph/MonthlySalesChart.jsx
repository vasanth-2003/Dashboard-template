import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { MoreVertical } from "lucide-react";

const data = [
  { month: "Jan", sales: 150 },
  { month: "Feb", sales: 370 },
  { month: "Mar", sales: 180 },
  { month: "Apr", sales: 290 },
  { month: "May", sales: 170 },
  { month: "Jun", sales: 180 },
  { month: "Jul", sales: 280 },
  { month: "Aug", sales: 95 },
  { month: "Sep", sales: 200 },
  { month: "Oct", sales: 380 },
  { month: "Nov", sales: 260 },
  { month: "Dec", sales: 100 },
];

export default function MonthlySalesChart() {
  return (
     <div >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
            Monthly Sales
          </h2>
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <MoreVertical className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Chart */}
        <div className="w-full h-[280px] sm:h-[320px] ">
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={data} barCategoryGap="30%">
              <CartesianGrid
                strokeDasharray="0"
                vertical={false}
                stroke="#E5E7EB"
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
                cursor={{ fill: "rgba(0,0,0,0.04)" }}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #E5E7EB",
                }}
              />
              <Bar
                dataKey="sales"
                fill="#4F46E5"
                radius={[8, 8, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
  );
}