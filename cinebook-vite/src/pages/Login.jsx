import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [form,    setForm]    = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/auth/login', {
        email:    form.email,
        password: form.password,
      })
      login(res.data.data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex">

      {/* ── Left decorative panel (hidden on mobile) ── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden items-center justify-center
                      bg-gradient-to-br from-dark-800 to-dark-900">

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[80px]
                        bg-gold/10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full blur-[60px]
                        bg-flame/10 animate-pulse"
             style={{ animationDelay: '1.5s' }} />

        {/* Center content */}
        <div className="relative z-10 text-center px-12 select-none">
          <div className="font-display text-7xl tracking-widest leading-none mb-5">
            CINE<br />
            <span className="text-gold">BOOK</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            Your gateway to the best cinema experience. Book tickets, pick seats, enjoy the show.
          </p>

          {/* Decorative film strip */}
          <div className="flex justify-center mt-10 gap-2 opacity-20">
            {[...Array(6)].map((_, i) => (
              <div key={i}
                   className="w-10 h-14 rounded-md bg-dark-500 border border-dark-300" />
            ))}
          </div>

          {/* Feature list */}
          <div className="mt-10 space-y-3 text-left max-w-xs mx-auto">
            {[
              ['🎬', 'Browse latest movies'],
              ['🎟', 'Book seats instantly'],
              ['💳', 'Secure payments'],
            ].map(([icon, text]) => (
              <div key={text} className="flex items-center gap-3 text-sm text-gray-500">
                <span className="text-base">{icon}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom border gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* ── Right form panel ──────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-dark-900">
        <div className="w-full max-w-[400px] animate-fade-up">

          {/* Header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-6 bg-gradient-to-r from-gold to-transparent" />
              <span className="text-[11px] font-bold tracking-[3px] uppercase text-gold">
                Sign In
              </span>
            </div>
            <h1 className="font-display text-5xl tracking-widest leading-none mb-2">
              WELCOME<br />
              <span className="text-gold">BACK</span>
            </h1>
            <p className="text-gray-500 text-sm mt-3">
              Sign in to continue to CineBook
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30
                            text-red-400 rounded-xl px-4 py-3 text-sm mb-6">
              <span>⚠</span> {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email Address</label>
              <input
                type="email" required placeholder="admin@movie.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input py-4 text-base"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password" required placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="input py-4 text-base"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 text-base rounded-xl mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900
                                   rounded-full animate-spin inline-block" />
                  Signing in…
                </span>
              ) : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-8">
            New to CineBook?{' '}
            <Link to="/register"
                  className="text-gold font-semibold hover:text-gold-light transition-colors">
              Create account
            </Link>
          </p>

          <p className="text-center text-sm mt-3">
            <Link to="/forgot-password"
                  className="text-gray-500 hover:text-gold transition-colors text-sm">
              Forgot your password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
