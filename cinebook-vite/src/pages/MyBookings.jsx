import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'
import { useToast } from '../components/useToast.jsx'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading,  setLoading]  = useState(true)
  const { showToast, ToastUI }  = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      // ✅ api.get() — fetch logged-in user's bookings
      const res = await api.get('/bookings/my')
      setBookings(res.data.data || [])
    } catch (err) {
      showToast('Failed to load bookings', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return
    try {
      // ✅ api.put() — cancel booking
      await api.put(`/bookings/${id}/cancel`)
      showToast('Booking cancelled successfully')
      fetchBookings()
    } catch (err) {
      showToast(err.response?.data?.message || 'Cancel failed', 'error')
    }
  }

  const statusClass = (s) => {
    if (s === 'CONFIRMED') return 'badge-confirmed'
    if (s === 'PAID')      return 'badge-paid'
    if (s === 'CANCELLED') return 'badge-cancelled'
    return 'badge-unpaid'
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">

      <div className="mb-8 animate-fade-up">
        <h1 className="text-2xl font-semibold mb-1">🎟 My Bookings</h1>
        <p className="text-sm text-gray-500">All your movie ticket bookings</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-36" />)}
        </div>
      ) : bookings.length === 0 ? (
        <div className="card text-center py-20 animate-fade-up">
          <div className="text-5xl mb-4">🎬</div>
          <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
          <p className="text-gray-500 text-sm mb-6">Browse movies and book your first ticket!</p>
          <button onClick={() => navigate('/')} className="btn-gold px-8 py-2.5 text-sm">
            Browse Movies
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b, i) => (
            <div
              key={b.id}
              className="card p-5 flex flex-col sm:flex-row justify-between gap-4
                         hover:border-gold/25 transition-colors duration-200 animate-fade-up"
              style={{ animationDelay: `${i * 0.06}s`, animationFillMode: 'both' }}
            >
              {/* Left info */}
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{b.movieTitle}</h3>
                <p className="text-xs text-gray-500">{b.theatreName} · {b.screenName}</p>
                <p className="text-xs text-gray-500">📅 {b.showDate} &nbsp; 🕐 {b.showTime?.slice(0, 5)}</p>
                <p className="text-xs text-gray-500">🪑 {b.numberOfSeats} seat{b.numberOfSeats > 1 ? 's' : ''}</p>
              </div>

              {/* Right — amount, status, actions */}
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className="text-xl font-bold text-gold">₹{b.totalAmount?.toFixed(2)}</span>
                <div className="flex gap-1.5 flex-wrap justify-end">
                  <span className={statusClass(b.status)}>{b.status}</span>
                  <span className={b.paymentStatus === 'PAID' ? 'badge-paid' : 'badge-unpaid'}>
                    {b.paymentStatus}
                  </span>
                </div>
                <div className="flex gap-2 mt-1">
                  {b.paymentStatus === 'UNPAID' && b.status !== 'CANCELLED' && (
                    <button
                      onClick={() => navigate(`/payment/${b.id}?amount=${b.totalAmount}`)}
                      className="bg-gold text-dark-900 text-xs font-bold px-4 py-1.5
                                 rounded-lg hover:bg-gold-light transition-colors"
                    >
                      Pay Now
                    </button>
                  )}
                  {/* View Ticket button for paid/confirmed bookings */}
                  {b.status !== 'CANCELLED' && (
                    <button
                      onClick={() => navigate(`/bookings/${b.id}/ticket`)}
                      className="bg-dark-600 border border-gold/40 text-gold text-xs
                                 font-semibold px-4 py-1.5 rounded-lg
                                 hover:bg-gold/10 transition-colors"
                    >
                      🎟 View Ticket
                    </button>
                  )}
                  {b.status !== 'CANCELLED' && (
                    <button
                      onClick={() => handleCancel(b.id)}
                      className="border border-dark-400 text-gray-500 text-xs px-4 py-1.5
                                 rounded-lg hover:border-red-400 hover:text-red-400 transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {ToastUI}
    </div>
  )
}
