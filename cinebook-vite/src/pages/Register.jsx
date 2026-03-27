import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [form,    setForm]    = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const { login } = useAuth()
  const navigate  = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setError('')
    setLoading(true)
    try {
      // Always registers as USER — Admin is only created via SQL
      const res = await api.post('/auth/register', {
        name:     form.name,
        email:    form.email,
        password: form.password,
      })
      login(res.data.data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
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
        <div className="absolute top-1/3 right-1/3 w-80 h-80 rounded-full blur-[90px]
                        bg-gold/8 animate-pulse"
             style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-60 h-60 rounded-full blur-[70px]
                        bg-flame/8 animate-pulse"
             style={{ animationDelay: '2s' }} />

        {/* Center content */}
        <div className="relative z-10 text-center px-12 select-none">
          <div className="font-display text-6xl tracking-widest leading-none mb-5">
            JOIN THE<br />
            <span className="text-gold">EXPERIENCE</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            Create your free account and start booking movie tickets in under a minute.
          </p>

          {/* Emoji row */}
          <div className="flex justify-center gap-5 mt-10 opacity-30 text-2xl">
            {['🎬', '🍿', '⭐', '🎭', '🎟'].map((e, i) => (
              <span key={i}>{e}</span>
            ))}
          </div>

          {/* Steps */}
          <div className="mt-10 space-y-4 text-left max-w-xs mx-auto">
            {[
              ['01', 'Create your account'],
              ['02', 'Browse movies & showtimes'],
              ['03', 'Book & pay securely'],
            ].map(([step, text]) => (
              <div key={step} className="flex items-center gap-4">
                <span className="font-display text-2xl tracking-wider text-gold/40">{step}</span>
                <span className="text-sm text-gray-500">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient border */}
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
                New Account
              </span>
            </div>
            <h1 className="font-display text-5xl tracking-widest leading-none mb-2">
              CREATE<br />
              <span className="text-gold">ACCOUNT</span>
            </h1>
            <p className="text-gray-500 text-sm mt-3">
              Join thousands of movie lovers
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30
                            text-red-400 rounded-xl px-4 py-3 text-sm mb-6">
              <span>⚠</span> {error}
            </div>
          )}

          {/* Form — no role field, always USER */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Full Name</label>
              <input
                type="text" required placeholder="John Doe"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input py-4 text-base"
              />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input
                type="email" required placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input py-4 text-base"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password" required placeholder="Min 6 characters"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="input py-4 text-base"
              />
              <p className="text-[11px] text-gray-600 mt-1.5">At least 6 characters</p>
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
                  Creating account…
                </span>
              ) : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-8">
            Already have an account?{' '}
            <Link to="/login"
                  className="text-gold font-semibold hover:text-gold-light transition-colors">
              Sign in
            </Link>
          </p>

          {/* Admin hint */}
          <p className="text-center text-xs text-gray-700 mt-3">
            Admin?{' '}
            <Link to="/login"
                  className="text-gray-600 hover:text-gray-400 transition-colors">
              Login here →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
