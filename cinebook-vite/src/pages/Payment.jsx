import React, { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'

const METHODS = [
  { id: 'UPI',        icon: '📱', label: 'UPI' },
  { id: 'CARD',       icon: '💳', label: 'Card' },
  { id: 'NETBANKING', icon: '🏦', label: 'Net Banking' },
  { id: 'WALLET',     icon: '👝', label: 'Wallet' },
]

export default function Payment() {
  const { bookingId } = useParams()
  const [params]      = useSearchParams()
  const amount        = params.get('amount') || '0'
  const navigate      = useNavigate()

  const [method,  setMethod]  = useState('UPI')
  const [txnId,   setTxnId]   = useState('')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [success, setSuccess] = useState(false)

  const handlePay = async () => {
    if (!txnId.trim()) { setError('Please enter a transaction ID'); return }
    setError('')
    setLoading(true)
    try {
      // ✅ api.post() — process payment
      await api.post('/payments', {
        bookingId:     Number(bookingId),
        paymentMethod: method,
        transactionId: txnId,
      })
      setSuccess(true)
      setTimeout(() => navigate('/my-bookings'), 2500)
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-5">
      <div className="card max-w-sm w-full p-14 text-center border-green-500/30 animate-fade-up">
        <div className="text-6xl mb-5">✅</div>
        <h2 className="text-2xl font-semibold text-green-400 mb-3">Payment Successful!</h2>
        <p className="text-gray-500 text-sm">Booking confirmed. Redirecting to My Bookings…</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-5 py-12
                    bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,184,75,0.05),transparent_60%)]">
      <div className="card w-full max-w-[480px] p-8 animate-fade-up">

        {/* Header */}
        <div className="mb-7">
          <h1 className="text-xl font-semibold mb-1">💳 Complete Payment</h1>
          <p className="text-sm text-gray-500">
            Booking <span className="text-gold font-semibold">#{bookingId}</span>
          </p>
        </div>

        {/* Amount */}
        <div className="flex justify-between items-center bg-gold/8 border border-gold/20
                        rounded-2xl px-5 py-4 mb-7">
          <span className="text-sm text-gray-400 font-medium">Total Amount</span>
          <span className="text-3xl font-bold text-gold">₹{parseFloat(amount).toFixed(2)}</span>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <p className="label mb-3">Payment Method</p>
          <div className="grid grid-cols-2 gap-2">
            {METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm
                            font-medium transition-all duration-200 text-left
                  ${method === m.id
                    ? 'border-gold bg-gold/8 text-white'
                    : 'border-dark-400 bg-dark-700 text-gray-400 hover:border-dark-300 hover:text-white'}`}
              >
                <span className="text-base">{m.icon}</span>
                <span className="flex-1">{m.label}</span>
                {method === m.id && <span className="text-gold text-xs font-bold">✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction ID */}
        <div className="mb-6">
          <p className="label">Transaction ID</p>
          <p className="text-xs text-gray-600 mb-2">For demo — click Generate or type any ID</p>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. TXN1234567890"
              value={txnId}
              onChange={e => setTxnId(e.target.value)}
              className="input flex-1"
            />
            <button
              onClick={() => setTxnId('TXN' + Date.now())}
              className="px-4 py-2 bg-dark-600 border border-dark-400 text-gray-300
                         rounded-xl text-sm font-medium hover:border-gold hover:text-gold
                         transition-colors whitespace-nowrap"
            >
              Generate
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-400/10 border border-red-400/50 text-red-400
                          rounded-xl px-4 py-3 text-sm mb-5">
            ⚠️ {error}
          </div>
        )}

        <button onClick={handlePay} disabled={loading} className="btn-gold w-full py-3.5 mb-3">
          {loading ? 'Processing…' : `Pay ₹${parseFloat(amount).toFixed(2)}`}
        </button>
        <button onClick={() => navigate(-1)} className="btn-outline w-full py-3 text-sm">
          ← Go Back
        </button>
      </div>
    </div>
  )
}
