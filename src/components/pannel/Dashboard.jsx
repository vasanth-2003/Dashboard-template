import React from 'react';
import { Users, Package, MoreVertical, ArrowUp, ArrowDown } from 'lucide-react';
import Card from '../layout/Card'
import { Box } from 'lucide-react';
import StatisticsCard from "../graph/StatisticGraph"
import MonthlySalesChart from '../graph/MonthlySalesChart';
import Table from './Table';
import TableLayout from '../layout/TableLayout';

const CardData = [
  {
    title: "Customer",
    icon: <Users />,
    price: "3,763",
    value: 11.3
  },
  {
    title: "Orders",
    icon: <Box />,
    price: "5,359",
    value: 7.5
  },
]

const Dashboard = () => {


  return (

    <div className="min-h-screen h-screen bg-slate-50 dark:bg-gray-900 p-4 md:p-8 font-sans text-slate-800 dark:text-gray-200 flex flex-col gap-3 overflow-auto">

      <div className="mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN: Stat Cards & Bar Chart */}
        <div className="lg:col-span-2 flex flex-col gap-6 ">

          {/* Top Stat Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CardData.map((data) => (
              <Card data={data} />
            ))}
          </ul>

          {/* Bar Chart Implementation */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm dark:shadow-gray-700 border border-slate-100 dark:border-gray-700 h-80 ">
            <MonthlySalesChart />
          </div>
        </div>

        {/* RIGHT COLUMN: Monthly Target */}
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-2xl shadow-sm dark:shadow-gray-700 border border-slate-100 dark:border-gray-700 flex flex-col justify-between  overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Monthly Target</h2>
                <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Target you've set for each month</p>
              </div>
              <button className="text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-gray-300 transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Gauge Chart Implementation */}
            <div className="relative w-full max-w-[280px] mx-auto mt-8 mb-4">
              <svg viewBox="0 0 200 120" className="w-full h-auto drop-shadow-sm">
                {/* Background Track */}
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Progress Track (75.55%) */}
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 * (1 - 0.7555)}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
                <span className="lg:text-4xl text-xl font-bold text-slate-800 dark:text-white tracking-tight">75.55%</span>
                <span className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded-full mt-2">
                  +10%
                </span>
              </div>
            </div>

            <p className="text-center text-slate-500 dark:text-gray-400 text-sm leading-relaxed mt-6 px-4">
              You earn <span className="font-semibold text-slate-700 dark:text-gray-300">$3287</span> today, it's higher than last month. Keep up your good work!
            </p>
          </div>

          {/* Bottom Stats Footer */}
          <div className="bg-slate-50/80 dark:bg-gray-800/80 border-t border-slate-100 dark:border-gray-700 grid grid-cols-3 divide-x divide-slate-200 dark:divide-gray-600 p-4">
            <div className="text-center">
              <p className="text-slate-500 dark:text-gray-400 text-xs font-medium mb-1">Target</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-sm font-bold text-slate-800 dark:text-white">$20K</span>
                <ArrowDown size={14} className="text-rose-500" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-slate-500 dark:text-gray-400 text-xs font-medium mb-1">Revenue</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-sm font-bold text-slate-800 dark:text-white">$20K</span>
                <ArrowUp size={14} className="text-emerald-500" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-slate-500 dark:text-gray-400 text-xs font-medium mb-1">Today</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-sm font-bold text-slate-800 dark:text-white">$20K</span>
                <ArrowUp size={14} className="text-emerald-500" />
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className="my-3 md:mx-auto lg:mx-0">
        <StatisticsCard />
      </div>
      <div className='md:mx-auto lg:mx-0'>
        <TableLayout />
      </div>
    </div>

  );
};

export default Dashboard;