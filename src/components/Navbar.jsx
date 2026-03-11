import React, { useState } from "react";
import { TextAlignEnd } from "lucide-react";
import { Search } from "lucide-react";
import { Bell } from "lucide-react";
import { X } from "lucide-react";
import Tooltip from "../tool-tip/Tooltip";
import Notification from "./pannel/Notification";
import { Sun } from 'lucide-react';
import { Moon } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux";
import store from "../redux/store";
import { setTheme } from "../redux/feature/themeslice";
import { useEffect } from "react";
import { useTheme } from "../hook/useTheme";

const  Navbar = ({ ...prop }) => {
  const { showSidebar, setShowSidebar,open,setOpen } = prop;
  const {theme, toggleTheme} = useTheme()
  const dispatch = useDispatch()
  // const [theme,setTheme] = useState(false)
  const themeStatus = useSelector((state)=>state.theme.isDark)
  
  const onsetTheme = ()=>{
    console.log("triggrend",theme)  
    toggleTheme()
  
  }
  //  useEffect(() => {
  //   const root = document.documentElement;
  //   console.log('root',root.classList)
  //   if (themeStatus) {
  //     console.log("sucess")
  //     root.classList.add("dark");
  //   } else {
  //     console.log("failure")
  //     root.classList.remove("dark");
  //   }

  //   localStorage.setItem("theme", themeStatus);

  // }, [themeStatus]);

 

  
  return (
    <header className="flex h-[80px] w-full items-center justify-between bg-white dark:bg-gray-900 px-6 py-4 shadow-sm dark:shadow-gray-700">
      {/* Left section: Hamburger & Search */}
      <div className="flex flex-1 items-center gap-4">
        {/* Hamburger Button */}
        <button
          className="flex h-[42px] w-[42px] items-center justify-center 
        rounded border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400
         hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          {showSidebar ? <X /> : <TextAlignEnd />}
          {/* <TextAlignEnd /> */}
        </button>

        {/* Search Bar */}
        <div className="hidden sm:flex max-w-md flex-1 items-center justify-between rounded-md border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2.5 mr-3">
          <div className="flex items-center gap-2">
            <Tooltip text={"search"} position="bottom">
              <Search className="text-gray-500 dark:text-gray-400 cursor-pointer" />
            </Tooltip>
            <input
              type="text"
              placeholder="Search or type command..."
              className="bg-transparent text-[15px] text-gray-500 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right section: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* theme change */}
        {theme==="dark"? (
          <Tooltip text={"Dark"} position="bottom">
          <button onClick={onsetTheme} className="cursor-pointer py-4 text-gray-600 dark:text-gray-400">
            <Moon/>
          </button>
          </Tooltip>
          ):(
            <Tooltip text={"Light"} position="bottom">
            <button onClick={onsetTheme} className="cursor-pointer py-4 text-gray-600 dark:text-gray-400">
              <Sun/>
            </button>
            </Tooltip>
          )}
        
        <div className="relative">
          {/* Notification Bell */}
        <Tooltip text="Notification" position="bottom">

          <button
            onClick={() => setOpen(!open)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
          >
            <Bell size={20} />

            {/* Notification Dot */}
            <span className="absolute right-[5px] top-[5px] h-[10px] w-[10px] rounded-full border-2 border-white bg-[#F97316]" />
          </button>

        </Tooltip>

        {/* Notification Dropdown */}
        {open && (
          <div className="absolute right-0 mt-3 z-50">
            <Notification />
          </div>
        )}

      </div>


        {/* User Profile Dropdown */}
        <button className="flex items-center gap-3 pl-2 ">
          <Tooltip text={"profile"} position="bottom">
            <div className="h-10 w-10 overflow-hidden rounded-full cursor-pointer">
              {/* Placeholder for actual avatar image */}

              <img
                src="https://i.pravatar.cc/150?u=musharof"
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            </div>
          </Tooltip>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="font-medium text-[#1C2434]">Musharof</span>
            {/* <Icons.ChevronDown /> */}
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
