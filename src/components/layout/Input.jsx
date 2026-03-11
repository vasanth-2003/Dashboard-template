import React from 'react'
import { Eye } from 'lucide-react';
import { useState } from 'react';
import { EyeOff } from 'lucide-react';

const Input = ({fieldPlaceholder, fieldType, filedLabel, value, onChange, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className='w-full'>
      {filedLabel &&
        <label
          htmlFor={filedLabel}
          className="mb-2 block text-[15px] font-medium text-[#1E293B] dark:text-gray-200 rubiks-font"
        >
          {filedLabel} <span className="text-[#ef4444]">*</span>
        </label>}
      {fieldType === "password" ? (
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            id={filedLabel}
            name="passwordField"
            className="inputField"
            placeholder={fieldPlaceholder}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#94a3b8] dark:text-gray-500 hover:text-[#64748b] dark:hover:text-gray-400 focus:outline-none"
          >
            {showPassword?  (<Eye />):(<EyeOff />)}
          </button>
        </div>

      ) : (
        <input value={value} onChange={onChange} {...props}  className='inputField' />
      )}
      
    </div>

  )
}

export default Input