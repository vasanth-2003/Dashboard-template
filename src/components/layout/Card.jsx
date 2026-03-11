import React from 'react'
import {Users,ArrowUp, ArrowDown} from "lucide-react"

const Card = ({data}) => {
  const {icon,title,price,value} = data
  console.log('icon',title)
  return (
    <li className="card">
      {/* Icon */}
      <div className="mb-6 flex h-[46px] w-[46px] items-center justify-center rounded-[10px] bg-[#F3F4F6] dark:bg-gray-700">
        {/* <Users size={22} className="text-[#1C2434]" strokeWidth={2} /> */}
        {icon}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1">
        <span className="text-[15px] font-medium text-[#64748B] dark:text-gray-400">{title}</span>
        <div className="flex items-end justify-between gap-2">
          <h2 className="text-[25px] font-bold leading-none text-[#1C2434] dark:text-white">{price}</h2>
          
          {/* Badge */}
          {value>10 ? (
            <div className="flex items-center gap-1 rounded-full bg-[#E5FAF2] px-2.5 py-1 text-[13px] font-medium text-[#059669]">
            <ArrowUp />
            <span>{value}%</span>
          </div>
          ):(
            <div className="flex items-center gap-1 rounded-full bg-red-50 dark:bg-red-900/20 text-rose-600 dark:text-red-400 px-2.5 py-1 text-[13px] font-medium">
            <ArrowDown />
            <span>{value}%</span>
          </div>
          )}
          
        </div>
      </div>
    </li>
  );
};

export default Card
