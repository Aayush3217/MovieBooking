import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'

export default function ForgotPassword() {
  const navigate = useNavigate()

  // step 1 = enter email, step 2 = enter OTP + new password
  const [step,        setStep]        = useState(1)
  const [email,       setEmail]       = useState('')
  const [otp,         setOtp]         = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading,     setLoading]     = useState(false)
  const [error,       setError]       = useState('')
  const [success,     setSuccess]     = useState(false)

  // ── Step 1: Send OTP ─────────────────────────────────
  const handleSendOtp = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      // POST /api/auth/forgot-password
      await api.post('/auth/forgot-password', { email })
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Verify OTP + Reset Password ──────────────
  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (newPassword.length < 6) { setError('Password must be at least 6 characters'); return }
    setError('')
    setLoading(true)
    try {
      // POST /api/auth/reset-password
      await api.post('/auth/reset-password', { email, otp, newPassword })
      setSuccess(true)
      setTimeout(() => navigate('/login'), 2500)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  // ── Success screen ────────────────────────────────────
  if (success) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-5">
      <div className="card text-center p-12 max-w-sm w-full animate-fade-up
                      border-green-500/30">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-xl font-semibold text-green-400 mb-2">Password Reset!</h2>
        <p className="text-gray-500 text-sm">Redirecting to login…</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-[calc(100vh-64px)] flex">

      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden items-center justify-center
                      bg-gradient-to-br from-dark-800 to-dark-900">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full blur-[80px]
                        bg-gold/10 animate-pulse" />
        <div className="relative z-10 text-center px-12">
          <div className="font-display text-6xl tracking-widest leading-none mb-5">
            RESET<br /><span className="text-gold">PASSWORD</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            Enter your email to receive a one-time password. Check your backend console for the OTP.
          </p>

          {/* Step indicators */}
          <div className="flex justify-center gap-6 mt-10">
            {[
              { n: '01', label: 'Enter email' },
              { n: '02', label: 'Enter OTP' },
              { n: '03', label: 'New password' },
            ].map(({ n, label }) => (
              <div key={n} className="text-center">
                <p className={`font-display text-2xl tracking-wider ${step >= 2 && n === '01' ? 'text-gold' : 'text-gray-700'}`}>
                  {n}
                </p>
                <p className="text-xs text-gray-600 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-dark-900">
        <div className="w-full max-w-[400px] animate-fade-up">

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-6 bg-gradient-to-r from-gold to-transparent" />
              <span className="text-[11px] font-bold tracking-[3px] uppercase text-gold">
                Step {step} of 2
              </span>
            </div>
            <h1 className="font-display text-5xl tracking-widest leading-none mb-2">
              {step === 1 ? (
                <>FORGOT<br /><span className="text-gold">PASSWORD?</span></>
              ) : (
                <>ENTER<br /><span className="text-gold">YOUR OTP</span></>
              )}
            </h1>
            <p className="text-gray-500 text-sm mt-3">
              {step === 1
                ? 'Enter your registered email to receive an OTP'
                : `OTP sent for ${email} — check your backend console`}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30
                            text-red-400 rounded-xl px-4 py-3 text-sm mb-5">
              <span>⚠</span> {error}
            </div>
          )}

          {/* ── Step 1: Email form ── */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <label className="label">Email Address</label>
                <input
                  type="email" required placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input py-4 text-base"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full py-4 text-base">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900
                                     rounded-full animate-spin inline-block" />
                    Sending OTP…
                  </span>
                ) : 'Send OTP →'}
              </button>
            </form>
          )}

          {/* ── Step 2: OTP + New Password form ── */}
          {step === 2 && (
            <form onSubmit={handleResetPassword} className="space-y-5">

              {/* OTP input — large digit-style */}
              <div>
                <label className="label">Enter 6-Digit OTP</label>
                <input
                  type="text"
                  required
                  placeholder="000000"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="input py-4 text-2xl tracking-[12px] text-center font-mono font-bold"
                />
                <p className="text-[11px] text-gray-600 mt-1.5 text-center">
                  Check your Spring Boot console for the OTP
                </p>
              </div>

              <div>
                <label className="label">New Password</label>
                <input
                  type="password" required placeholder="Min 6 characters"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="input py-4 text-base"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full py-4 text-base">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900
                                     rounded-full animate-spin inline-block" />
                    Resetting…
                  </span>
                ) : 'Reset Password →'}
              </button>

              {/* Resend OTP */}
              <p className="text-center text-sm text-gray-600">
                Didn't get OTP?{' '}
                <button type="button"
                        onClick={() => { setStep(1); setOtp(''); setError('') }}
                        className="text-gold font-semibold hover:text-gold-light transition-colors">
                  Resend
                </button>
              </p>
            </form>
          )}

          <p className="text-center text-sm text-gray-600 mt-8">
            Remember your password?{' '}
            <Link to="/login" className="text-gold font-semibold hover:text-gold-light transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
