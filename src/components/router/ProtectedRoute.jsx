import React from 'react'
import { Navigate } from 'react-router-dom'
import DashboardLayout from "../layout/DashboardLayout"
import Chart from '../pannel/Chart'
import Dashboard from '../pannel/Dashboard'
import Table from '../pannel/Table'

const ProtectedRoute = [
  {
    path: "/dashboard",
    element: (
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>)
  },
  {
    path: "/chart",
    element: (
      <DashboardLayout>
        <Chart />
      </DashboardLayout>
    )
  },
  {
    path: "/table",
    element: (
      <DashboardLayout>
        <Table />
      </DashboardLayout>
    )
  }
]
export default ProtectedRoute
