import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'

export default function ETicket() {
  const { id }   = useParams()
  const navigate = useNavigate()

  const [ticket,  setTicket]  = useState(null)
  const [qrCode,  setQrCode]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const ticketRef             = useRef(null)

  useEffect(() => {
    fetchTicket()
  }, [id])

  const fetchTicket = async () => {
    try {
      // GET /api/bookings/{id}/ticket
      const [ticketRes, qrRes] = await Promise.all([
        api.get(`/bookings/${id}/ticket`),
        api.get(`/bookings/${id}/qr`),
      ])
      setTicket(ticketRes.data.data)
      setQrCode(qrRes.data.data.qrCode)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load ticket')
    } finally {
      setLoading(false)
    }
  }

  // Print ticket as PDF using browser's print dialog
  const handleDownload = () => {
    const printContent = ticketRef.current.innerHTML
    const win = window.open('', '_blank')
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>CineBook E-Ticket — ${ticket.bookingRef}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', sans-serif; background: #fff; padding: 20px; }
            .ticket { max-width: 420px; margin: 0 auto; border: 2px solid #000; border-radius: 16px; overflow: hidden; }
            .ticket-header { background: #111; color: #f0c040; padding: 20px; text-align: center; }
            .ticket-header h1 { font-size: 28px; letter-spacing: 4px; }
            .ticket-header p  { font-size: 12px; color: #999; margin-top: 4px; }
            .movie-section { background: #1a1a1a; color: white; padding: 20px; text-align: center; }
            .movie-title  { font-size: 22px; font-weight: 700; color: #f0c040; }
            .movie-meta   { font-size: 12px; color: #aaa; margin-top: 6px; }
            .ticket-body  { padding: 20px; background: white; }
            .info-row     { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #eee; font-size: 13px; }
            .info-label   { color: #666; text-transform: uppercase; font-size: 11px; font-weight: 600; }
            .info-value   { font-weight: 600; color: #111; }
            .divider      { border: none; border-top: 2px dashed #ddd; margin: 16px 0; }
            .qr-section   { text-align: center; padding: 16px 0; }
            .qr-section img { width: 150px; height: 150px; }
            .qr-label     { font-size: 11px; color: #999; margin-top: 8px; }
            .ref-badge    { background: #111; color: #f0c040; text-align: center; padding: 12px; font-size: 16px; font-weight: 700; letter-spacing: 2px; }
            .status-badge { display: inline-block; padding: 3px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; }
            .status-confirmed { background: #e8f5e9; color: #2e7d32; }
            .status-paid      { background: #e3f2fd; color: #1565c0; }
            .status-cancelled { background: #ffebee; color: #c62828; }
          </style>
        </head>
        <body>${printContent}</body>
      </html>
    `)
    win.document.close()
    win.focus()
    setTimeout(() => { win.print(); win.close() }, 500)
  }

  const statusColor = (s) => {
    if (s === 'PAID')      return 'text-blue-400  bg-blue-400/10  border-blue-400/30'
    if (s === 'CONFIRMED') return 'text-green-400 bg-green-400/10 border-green-400/30'
    if (s === 'CANCELLED') return 'text-red-400   bg-red-400/10   border-red-400/30'
    return 'text-gray-400 bg-gray-400/10 border-gray-400/30'
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
    </div>
  )

  if (error) return (
    <div className="max-w-lg mx-auto px-5 py-20 text-center">
      <p className="text-red-400 mb-4">⚠️ {error}</p>
      <button onClick={() => navigate('/my-bookings')} className="btn-gold px-6 py-2 text-sm">
        ← Back to Bookings
      </button>
    </div>
  )

  return (
    <div className="max-w-lg mx-auto px-5 py-10">

      {/* Page header */}
      <div className="flex items-center justify-between mb-7 animate-fade-up">
        <div>
          <button onClick={() => navigate('/my-bookings')}
            className="text-gray-500 hover:text-gold text-sm transition-colors mb-2 flex items-center gap-1">
            ← My Bookings
          </button>
          <h1 className="text-2xl font-semibold">🎟 Your E-Ticket</h1>
        </div>
        <button
          onClick={handleDownload}
          className="btn-gold px-5 py-2.5 text-sm flex items-center gap-2"
        >
          ⬇ Download PDF
        </button>
      </div>

      {/* ── TICKET CARD ── */}
      <div
        ref={ticketRef}
        className="ticket animate-fade-up"
        style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
      >
        {/* Printable ticket HTML (also displayed on screen) */}
        <div className="ticket">

          {/* Header */}
          <div className="ticket-header">
            <h1>CINE<span style={{ color: '#f0c040' }}>BOOK</span></h1>
            <p>Official E-Ticket</p>
          </div>

          {/* Movie */}
          <div className="movie-section">
            <div className="movie-title">{ticket.movieTitle}</div>
            <div className="movie-meta">
              {ticket.movieGenre} · {ticket.movieLanguage}
            </div>
          </div>

          {/* Ticket body */}
          <div className="ticket-body">
            <div className="info-row">
              <span className="info-label">Theatre</span>
              <span className="info-value">{ticket.theatreName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Screen</span>
              <span className="info-value">{ticket.screenName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Date</span>
              <span className="info-value">{ticket.showDate}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Time</span>
              <span className="info-value">{ticket.showTime?.slice(0, 5)}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Seats</span>
              <span className="info-value">{ticket.numberOfSeats} seat{ticket.numberOfSeats > 1 ? 's' : ''}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Amount Paid</span>
              <span className="info-value" style={{ color: '#f0c040' }}>₹{ticket.totalAmount?.toFixed(2)}</span>
            </div>
            <div className="info-row" style={{ border: 'none' }}>
              <span className="info-label">Booked By</span>
              <span className="info-value">{ticket.userName}</span>
            </div>

            <hr className="divider" />

            {/* QR Code */}
            <div className="qr-section">
              {qrCode ? (
                <>
                  <img
                    src={`data:image/png;base64,${qrCode}`}
                    alt="Booking QR Code"
                    style={{ width: 160, height: 160, margin: '0 auto', display: 'block' }}
                  />
                  <p className="qr-label" style={{ color: '#888', fontSize: 11, marginTop: 8 }}>
                    Scan at theatre entrance
                  </p>
                </>
              ) : (
                <div style={{ width: 160, height: 160, background: '#f5f5f5',
                              borderRadius: 8, margin: '0 auto',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: '#999', fontSize: 12 }}>
                  QR not available
                </div>
              )}
            </div>

            <hr className="divider" />
          </div>

          {/* Booking reference */}
          <div className="ref-badge">
            {ticket.bookingRef}
          </div>

          {/* Status */}
          <div style={{ textAlign: 'center', padding: '10px', background: '#f9f9f9' }}>
            <span className={`status-badge status-${ticket.status?.toLowerCase()}`}>
              {ticket.status}
            </span>
            <p style={{ fontSize: 10, color: '#bbb', marginTop: 6 }}>
              Booked on {new Date(ticket.bookedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-5 animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        <button onClick={handleDownload} className="btn-gold flex-1 py-3 text-sm">
          ⬇ Download as PDF
        </button>
        <button onClick={() => navigate('/my-bookings')} className="btn-outline flex-1 py-3 text-sm">
          ← Back
        </button>
      </div>

      {/* Tip */}
      <p className="text-center text-xs text-gray-600 mt-4">
        Show this ticket or the QR code at the theatre entrance
      </p>
    </div>
  )
}
