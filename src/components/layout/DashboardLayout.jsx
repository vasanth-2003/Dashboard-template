import React from 'react'
import Navbar from "../Navbar"
import Sidebar from '../Sidebar'
import { useState } from 'react'


const DashboardLayout = ({ children }) => {
  const [showSidebar, setShowSidebar] = useState(true)
  const [open, setOpen] = useState(false)
  return (
    <section className='min-h-screen h-screen flex flex-row overflow-hidden'>
      <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

      <div className="flex flex-col w-full ">
      <Navbar setShowSidebar={setShowSidebar} showSidebar={showSidebar} open = {open} setOpen = {setOpen}/>

  <div className="flex-1 w-full bg-blue-50/40 dark:bg-gray-900 relative min-h-screen ">
    
    <div
      className={`
        absolute inset-0 bg-transparent transition-opacity duration-300 z-40
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
      onClick={() => setOpen(false)}
    />
      {children}
  </div>
</div>

    </section>
  )
}

export default DashboardLayout