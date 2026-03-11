import React, { useState } from "react";
import logo from "../assets/logo.svg"
import { LayoutDashboard } from 'lucide-react';
import { Calendar } from 'lucide-react';
import { UserRound } from 'lucide-react';
import { BookText } from 'lucide-react';
import { TableProperties } from 'lucide-react';
import { ChartPie } from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import { ChevronUp } from 'lucide-react';
import { Sidebaroptions } from "./constant/Sidebaroptions";
import SidebarItems from "./SidebarItems";
import logo1 from "../assets/logo1.png"
import { Link, useNavigate } from "react-router-dom";
import { LogOut } from 'lucide-react';
import Tooltip from "../tool-tip/Tooltip";


const Sidebar = ({...prop}) => {
    const {showSidebar,setShowSidebar} = prop
    const navigate = useNavigate()
    console.log("Sidebar",showSidebar)
    return (
        
        <aside className={`min-h-screen 
        flex-col border-r border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 font-sans flex shadow-md dark:shadow-gray-700 transition-all duration-300 ease-in-out 
        ${showSidebar ? "w-80 " : " w-20 items-center"}`}>

            {/* Brand Logo */}
            <Link to = "/dashboard" >
            <div className="mb-10 flex items-center gap-3 cursor-pointer">
             {showSidebar ===true ? (<img src={logo} className="w-full"/>):(<img src={logo1}/>)}   
            </div>
            </Link>
            {/* Menu Header */}
            <h3 className="mb-5 px-2 text-[13px] font-medium tracking-wide text-[#8A99AF] dark:text-gray-400 text-start">
                MENU
            </h3>

            {/* Map through navigation data */}
            <nav 
            className = {`${!showSidebar && `items-center`} flex flex-col gap-1.5 justify-between h-screen w-full`}
            >
                <ul className="flex flex-col gap-4">
                    {Sidebaroptions.map((item, index) => (
                    <SidebarItems key={index} item={item} onClick={() => handleToggle(index)} showSidebar = {showSidebar}/>
                ))}
                </ul>
                {showSidebar === true? (
                    <Link to = "/" className="hover:text-[#f21c04fe] font-semibold hover:bg-red-200/20 dark:hover:bg-red-900/20 text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 py-3 px-4 rounded-xl">
                   <span className="flex gap-2"><LogOut/><p>Signout</p></span>
                </Link>
                ):(
                    <Tooltip text={"logOut"} position="right">
                    <button onClick={()=>navigate("/")} className=" hover:bg-gray-200 dark:hover:bg-gray-700 transform duration-300 p-3 rounded-2xl cursor-pointer">
                        <LogOut/>
                    </button>
                    </Tooltip>
                    )}
            </nav>
                
        </aside>
       
    );
};

export default Sidebar;