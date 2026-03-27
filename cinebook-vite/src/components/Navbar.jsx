import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className={`text-[11px] font-bold uppercase tracking-widest pb-0.5 border-b-2
        transition-all duration-200
        ${pathname === to
          ? 'text-white border-gold'
          : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-dark-300'
        }`}
    >
      {children}
    </Link>
  )

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/95 backdrop-blur-md border-b border-dark-500">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">🎬</span>
          <span className="font-display text-2xl tracking-[3px] leading-none">
            CINE<span className="text-gold">BOOK</span>
          </span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-7">
          <NavLink to="/">Movies</NavLink>
          {user    && <NavLink to="/my-bookings">My Bookings</NavLink>}
          {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        </div>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-500 hidden md:block truncate max-w-[120px]">
                {user.name}
              </span>
              {isAdmin && (
                <span className="bg-gold text-dark-900 text-[9px] font-black px-2 py-0.5
                                 rounded tracking-widest">
                  ADMIN
                </span>
              )}
              <button
                onClick={() => { logout(); navigate('/') }}
                className="btn-outline text-xs px-4 py-2"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login"    className="btn-outline text-xs px-4 py-2">Login</Link>
              <Link to="/register" className="btn-gold    text-xs px-4 py-2">Register</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}
