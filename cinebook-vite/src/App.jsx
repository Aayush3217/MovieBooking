import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Navbar      from './components/Navbar.jsx'
import Home        from './pages/Home.jsx'
import Login       from './pages/Login.jsx'
import Register    from './pages/Register.jsx'
import MovieDetail from './pages/MovieDetail.jsx'
import MyBookings  from './pages/MyBookings.jsx'
import Payment     from './pages/Payment.jsx'
import Admin       from './pages/Admin.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ETicket     from './pages/ETicket.jsx'

// Redirect to /login if not authenticated
function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

// Redirect to / if not admin
function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth()
  if (!user)    return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/"      replace />
  return children
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/"                   element={<Home />} />
        <Route path="/movies/:id"         element={<MovieDetail />} />
        <Route path="/login"              element={<Login />} />
        <Route path="/register"           element={<Register />} />
        <Route path="/forgot-password"    element={<ForgotPassword />} />
        <Route path="/bookings/:id/ticket" element={<PrivateRoute><ETicket /></PrivateRoute>} />
        <Route path="/my-bookings"        element={<PrivateRoute><MyBookings /></PrivateRoute>} />
        <Route path="/payment/:bookingId" element={<PrivateRoute><Payment /></PrivateRoute>} />
        <Route path="/admin"              element={<AdminRoute><Admin /></AdminRoute>} />
        <Route path="*"                   element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
