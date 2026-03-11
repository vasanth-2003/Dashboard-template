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
import MonthlySalesChart from "../graph/MonthlySalesChart";
import StatisticsCard from "../graph/StatisticGraph";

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

export default function Chart() {
  return (
    <div className="flex flex-col gap-4 px-6 py-4 overflow-auto min-h-screen h-screen ">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
            Bar Chart
          </h2>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm dark:shadow-gray-700 border border-slate-100 dark:border-gray-700 h-80">
        <MonthlySalesChart/>
      </div>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
            Line Chart
      </h2>
      <div className="pb-6">
        <StatisticsCard/>
      </div>
      
    </div>
     
  );
}