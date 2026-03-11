import React from 'react'
import { Navigate } from 'react-router-dom'
import Login from '../../auth/Signin'
import Register from "../../auth/Register"
import AuthLayout from '../layout/AuthLayout'

const PublicRoute = [
  {
    path:"/",
    element:(
      <AuthLayout>
        <Login/>
      </AuthLayout>
      
    )
  },
  {
    path:"/signup",
    element:(
      <AuthLayout>
        <Register/>
      </AuthLayout>
      
    )
  }
]
export default PublicRoute
