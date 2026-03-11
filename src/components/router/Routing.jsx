import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import PublicRoute from './PublicRoute'
import ProtectedRoute from './ProtectedRoute'

const routing = createBrowserRouter([
    ...PublicRoute,
    ...ProtectedRoute
])

export default routing