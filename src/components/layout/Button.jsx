import React from 'react'

const Button = ({ children, onClick, type}) => {
  return (
    <button type={type} onClick={onClick} className="btn-style cursor-pointer">
      {children}
    </button>
  )
}

export default Button
