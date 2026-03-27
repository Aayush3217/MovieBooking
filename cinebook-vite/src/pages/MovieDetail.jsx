import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../components/useToast.jsx'

export default function MovieDetail() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast, ToastUI } = useToast()

  const [movie,     setMovie]     = useState(null)
  const [showtimes, setShowtimes] = useState([])
  const [selected,  setSelected]  = useState(null)
  const [seats,     setSeats]     = useState(1)
  const [loading,   setLoading]   = useState(true)
  const [booking,   setBooking]   = useState(false)

  useEffect(() => {
    fetchData()
  }, [id])

  const fetchData = async () => {
    try {
      // ✅ api.get() — fetch movie details
      const movieRes = await api.get(`/movies/${id}`)
      setMovie(movieRes.data.data)

      // ✅ api.get() — fetch showtimes for this movie
      const showRes = await api.get(`/showtimes/movie/${id}`)
      setShowtimes(showRes.data.data || [])
    } catch (err) {
      showToast('Failed to load movie details', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleBook = async () => {
    if (!user)    { navigate('/login'); return }
    if (!selected){ showToast('Please select a showtime', 'error'); return }

    setBooking(true)
    try {
      // ✅ api.post() — create booking
      const res = await api.post('/bookings', {
        showtimeId:    selected.id,
        numberOfSeats: seats,
      })
      showToast('Booking confirmed! Redirecting to payment…')
      setTimeout(() => {
        navigate(`/payment/${res.data.data.id}?amount=${selected.ticketPrice * seats}`)
      }, 1400)
    } catch (err) {
      showToast(err.response?.data?.message || 'Booking failed', 'error')
    } finally {
      setBooking(false)
    }
  }

  if (loading) return <div className="max-w-6xl mx-auto px-5 py-20 text-center text-gray-500">Loading…</div>
  if (!movie)  return <div className="max-w-6xl mx-auto px-5 py-20 text-center text-gray-500">Movie not found</div>

  return (
    <div>
      {/* ── Hero ──────────────────────────────────── */}
      <div className="relative border-b border-dark-500 overflow-hidden">
        {movie.posterUrl && (
          <img src={movie.posterUrl} alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-15 blur-sm scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/85 to-dark-900/40" />

        <div className="max-w-6xl mx-auto px-5 py-14 relative z-10 flex gap-8 items-start animate-fade-up">
          {/* Poster */}
          <div className="shrink-0 w-36 h-52 rounded-2xl overflow-hidden border border-dark-400 shadow-card hidden sm:block">
            {movie.posterUrl
              ? <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover"
                     onError={e => e.target.style.display = 'none'} />
              : <div className="w-full h-full flex items-center justify-center bg-dark-600 text-5xl">🎬</div>
            }
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex gap-2 mb-3 flex-wrap">
              {movie.genre    && <span className="tag-gold">{movie.genre}</span>}
              {movie.language && <span className="tag-flame">{movie.language}</span>}
            </div>
            <h1 className="font-display leading-none tracking-wide mb-4"
                style={{ fontSize: 'clamp(32px,6vw,68px)' }}>
              {movie.title}
            </h1>
            <div className="flex gap-6 text-sm text-gray-400 mb-4">
              <span>⭐ {movie.rating} / 10</span>
              <span>⏱ {movie.duration} min</span>
            </div>
            {movie.description && (
              <p className="text-gray-400 text-sm max-w-lg leading-relaxed">{movie.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Showtimes ─────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-5 py-10">
        <h2 className="text-lg font-semibold mb-5">🎟 Select Showtime</h2>

        {showtimes.length === 0 ? (
          <p className="text-gray-500 text-center py-10">No showtimes available for this movie.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {showtimes.map((s) => (
              <div
                key={s.id}
                onClick={() => { setSelected(s); setSeats(1) }}
                className={`card p-4 cursor-pointer transition-all duration-200 hover:-translate-y-1
                  ${selected?.id === s.id
                    ? 'border-gold bg-gold/5 shadow-gold'
                    : 'hover:border-dark-300'}`}
              >
                <p className="font-semibold text-sm mb-0.5">{s.theatreName}</p>
                <p className="text-xs text-gray-500 mb-3">{s.screenName}</p>
                <div className="text-xs text-gray-400 space-y-1 mb-3">
                  <p>📅 {s.showDate}</p>
                  <p>🕐 {s.showTime?.slice(0, 5)}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gold">₹{s.ticketPrice}</span>
                  <span className={`text-xs font-medium ${s.availableSeats < 10 ? 'text-red-400' : 'text-gray-500'}`}>
                    {s.availableSeats} left
                  </span>
                </div>
                {selected?.id === s.id && (
                  <p className="text-center text-[11px] font-bold text-gold mt-2">✓ Selected</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── Booking Panel ────────────────────── */}
        {selected && (
          <div className="card max-w-md p-7 border-gold/40 animate-fade-up">
            <h3 className="font-semibold mb-5">📋 Booking Summary</h3>
            <div className="space-y-3 mb-6 text-sm">
              {[
                ['Movie',   movie.title],
                ['Theatre', selected.theatreName],
                ['Screen',  selected.screenName],
                ['Date',    selected.showDate],
                ['Time',    selected.showTime?.slice(0, 5)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}

              {/* Seat counter */}
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Seats</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSeats(Math.max(1, seats - 1))}
                    className="w-7 h-7 rounded-lg bg-dark-600 border border-dark-400
                               hover:border-gold hover:text-gold transition-colors
                               flex items-center justify-center text-sm"
                  >−</button>
                  <span className="font-bold w-4 text-center">{seats}</span>
                  <button
                    onClick={() => setSeats(Math.min(10, seats + 1, selected.availableSeats))}
                    className="w-7 h-7 rounded-lg bg-dark-600 border border-dark-400
                               hover:border-gold hover:text-gold transition-colors
                               flex items-center justify-center text-sm"
                  >+</button>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-dark-400">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-gold">
                  ₹{(selected.ticketPrice * seats).toFixed(2)}
                </span>
              </div>
            </div>

            <button onClick={handleBook} disabled={booking} className="btn-gold w-full py-3 text-sm">
              {booking ? 'Booking…' : '🎬 Confirm Booking'}
            </button>
          </div>
        )}
      </div>

      {ToastUI}
    </div>
  )
}
