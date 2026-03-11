import React from 'react'
import bannerimg from "../../assets/banner.png";

const AuthLayout = ({children}) => {
  return (
    <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-900 flex flex-col md:flex-row font-sans">
      
      {/* LEFT SIDE - FORM */}
      {children}

      {/* RIGHT SIDE - IMAGE */}
      <div className="hidden lg:flex md:w-1/2">
        <img
          src={bannerimg}
          alt="Banner"
          className="w-full h-screen object-cover"
        />
      </div>

    </div>
  )
}

export default AuthLayout