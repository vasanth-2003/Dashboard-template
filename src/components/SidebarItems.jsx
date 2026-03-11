import React from 'react'
import { NavLink } from 'react-router-dom'
import Tooltip from '../tool-tip/Tooltip'

const SidebarItems = ({ ...props }) => {
  const { title, to, icon } = props.item
  const showSidebar = props.showSidebar
  console.log("showSidebar", props.showSidebar)
  return (
    <>
      <li className="w-full relative">
        <NavLink
          to={to}
          className={({ isActive }) =>
            `flex justify-center items-center rounded-lg transition-all duration-300 ease-in-out 
       ${showSidebar ? "justify-start px-4 py-3 gap-3" : "justify-start  w-10 h-10 px-2"}
       ${isActive
              ? "bg-[#EFF4FB] dark:bg-blue-900/20 text-[#3C50E0] dark:text-blue-400 "
              : "text-[#64748B] dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`
          }
        >
          {/* Icon */}
          {showSidebar? (
            <span className="text-xl shrink-0 ">{icon}</span>
          ):(
            <Tooltip text={title} position='right'>
          <span className="text-xl shrink-0 ">{icon}</span>
          </Tooltip>
          )}
          
          {/* Title */}
          <span
            className={`whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out
            ${showSidebar
                ? "opacity-100 ml-0 w-auto"
                : "opacity-0 -ml-2 w-0"
              }`}
          >
                {title}
          </span>
        </NavLink>

      </li>

    </>

  )
}

export default SidebarItems