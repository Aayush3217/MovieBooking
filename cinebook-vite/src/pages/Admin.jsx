import React, { useState, useEffect } from 'react'
import api from '../services/api.jsx'
import { useToast } from '../components/useToast.jsx'

const emptyMovie    = { title: '', genre: '', language: '', duration: '', posterUrl: '', rating: '' }
const emptyShowtime = { movieId: '', theatreName: '', screenName: '', showDate: '', showTime: '', ticketPrice: '', totalSeats: '' }

export default function Admin() {
  const [tab,       setTab]       = useState('movies')
  const [movies,    setMovies]    = useState([])
  const [showtimes, setShowtimes] = useState([])
  const [mForm,     setMForm]     = useState(emptyMovie)
  const [sForm,     setSForm]     = useState(emptyShowtime)
  const [loading,   setLoading]   = useState(false)
  const { showToast, ToastUI }    = useToast()

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    try {
      const [m, s] = await Promise.all([api.get('/movies'), api.get('/showtimes')])
      setMovies(m.data.data || [])
      setShowtimes(s.data.data || [])
    } catch { showToast('Failed to load data', 'error') }
  }

  // api.post() — add movie
  const handleAddMovie = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/movies', {
        title:     mForm.title,
        genre:     mForm.genre,
        language:  mForm.language,
        duration:  Number(mForm.duration),
        posterUrl: mForm.posterUrl,
        rating:    Number(mForm.rating),
      })
      showToast('Movie added successfully!')
      setMForm(emptyMovie)
      fetchAll()
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add movie', 'error')
    } finally { setLoading(false) }
  }

  // api.delete() — delete movie
  const handleDeleteMovie = async (id) => {
    if (!window.confirm('Delete this movie?')) return
    try {
      await api.delete(`/movies/${id}`)
      showToast('Movie deleted')
      fetchAll()
    } catch (err) { showToast(err.response?.data?.message || 'Delete failed', 'error') }
  }

  // api.post() — add showtime
  const handleAddShowtime = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/showtimes', {
        movieId:     Number(sForm.movieId),
        theatreName: sForm.theatreName,
        screenName:  sForm.screenName,
        showDate:    sForm.showDate,
        showTime:    sForm.showTime,
        ticketPrice: Number(sForm.ticketPrice),
        totalSeats:  Number(sForm.totalSeats),
      })
      showToast('Showtime added successfully!')
      setSForm(emptyShowtime)
      fetchAll()
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to add showtime', 'error')
    } finally { setLoading(false) }
  }

  // api.delete() — delete showtime
  const handleDeleteShowtime = async (id) => {
    if (!window.confirm('Delete showtime?')) return
    try {
      await api.delete(`/showtimes/${id}`)
      showToast('Showtime deleted')
      fetchAll()
    } catch (err) { showToast(err.response?.data?.message || 'Delete failed', 'error') }
  }

  const F = ({ label, children }) => (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">

      {/* Header */}
      <div className="mb-7 animate-fade-up">
        <h1 className="text-2xl font-semibold mb-1">⚙️ Admin Panel</h1>
        <p className="text-sm text-gray-500">Manage movies and showtimes</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-dark-800 border border-dark-500 rounded-xl p-1 w-fit gap-1 mb-8">
        {[
          ['movies',    `🎬 Movies (${movies.length})`],
          ['showtimes', `🕐 Showtimes (${showtimes.length})`],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200
              ${tab === key
                ? 'bg-gold text-dark-900'
                : 'text-gray-500 hover:text-gray-200'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── MOVIES TAB ── */}
      {tab === 'movies' && (
        <div className="space-y-6 animate-fade-up">

          {/* Add Movie Form */}
          <div className="card p-6">
            <p className="text-xs font-bold text-gold uppercase tracking-widest mb-5">
              Add New Movie
            </p>
            <form onSubmit={handleAddMovie} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <F label="Title *">
                  <input required placeholder="e.g. Stree 2" className="input"
                    value={mForm.title}
                    onChange={e => setMForm({ ...mForm, title: e.target.value })} />
                </F>
                <F label="Genre">
                  <input placeholder="e.g. Action/Drama" className="input"
                    value={mForm.genre}
                    onChange={e => setMForm({ ...mForm, genre: e.target.value })} />
                </F>
                <F label="Language">
                  <input placeholder="e.g. Hindi" className="input"
                    value={mForm.language}
                    onChange={e => setMForm({ ...mForm, language: e.target.value })} />
                </F>
                <F label="Duration (mins)">
                  <input type="number" placeholder="150" className="input"
                    value={mForm.duration}
                    onChange={e => setMForm({ ...mForm, duration: e.target.value })} />
                </F>
                <F label="Rating (0–10)">
                  <input type="number" step="0.1" min="0" max="10" placeholder="8.5" className="input"
                    value={mForm.rating}
                    onChange={e => setMForm({ ...mForm, rating: e.target.value })} />
                </F>
                <F label="Poster URL">
                  <input placeholder="https://..." className="input"
                    value={mForm.posterUrl}
                    onChange={e => setMForm({ ...mForm, posterUrl: e.target.value })} />
                </F>
              </div>
              <button type="submit" disabled={loading} className="btn-gold px-6 py-2.5 text-sm">
                {loading ? 'Adding…' : '+ Add Movie'}
              </button>
            </form>
          </div>

          {/* Movies Table */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-dark-500 text-sm font-semibold">
              All Movies ({movies.length})
            </div>
            {movies.length === 0 ? (
              <p className="text-center text-gray-500 py-10 text-sm">
                No movies yet. Add one above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-dark-800 text-gray-500 text-[11px] uppercase tracking-wider">
                      {['Title', 'Genre', 'Language', 'Duration', 'Rating', 'Action'].map(h => (
                        <th key={h} className="text-left px-5 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {movies.map((m, i) => (
                      <tr key={m.id}
                          className={`border-t border-dark-500/40 hover:bg-dark-700/40 transition-colors
                                      ${i % 2 === 1 ? 'bg-dark-800/20' : ''}`}>
                        <td className="px-5 py-3.5 font-medium max-w-[160px] truncate">{m.title}</td>
                        <td className="px-5 py-3.5">
                          <span className="tag-gold">{m.genre}</span>
                        </td>
                        <td className="px-5 py-3.5 text-gray-400">{m.language}</td>
                        <td className="px-5 py-3.5 text-gray-400">{m.duration} min</td>
                        <td className="px-5 py-3.5 text-gold font-semibold">⭐ {m.rating}</td>
                        <td className="px-5 py-3.5">
                          <button onClick={() => handleDeleteMovie(m.id)} className="btn-danger">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── SHOWTIMES TAB ── */}
      {tab === 'showtimes' && (
        <div className="space-y-6 animate-fade-up">

          {/* Add Showtime Form */}
          <div className="card p-6">
            <p className="text-xs font-bold text-gold uppercase tracking-widest mb-5">
              Add New Showtime
            </p>
            <form onSubmit={handleAddShowtime} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <F label="Movie *">
                  <select required className="input"
                    value={sForm.movieId}
                    onChange={e => setSForm({ ...sForm, movieId: e.target.value })}>
                    <option value="">Select movie</option>
                    {movies.map(m => (
                      <option key={m.id} value={m.id}>{m.title}</option>
                    ))}
                  </select>
                </F>
                <F label="Theatre Name *">
                  <input required placeholder="PVR Ludhiana" className="input"
                    value={sForm.theatreName}
                    onChange={e => setSForm({ ...sForm, theatreName: e.target.value })} />
                </F>
                <F label="Screen Name *">
                  <input required placeholder="Screen 1" className="input"
                    value={sForm.screenName}
                    onChange={e => setSForm({ ...sForm, screenName: e.target.value })} />
                </F>
                <F label="Date *">
                  <input required type="date" className="input"
                    value={sForm.showDate}
                    onChange={e => setSForm({ ...sForm, showDate: e.target.value })} />
                </F>
                <F label="Time *">
                  <input required type="time" className="input"
                    value={sForm.showTime}
                    onChange={e => setSForm({ ...sForm, showTime: e.target.value })} />
                </F>
                <F label="Ticket Price ₹ *">
                  <input required type="number" placeholder="220" className="input"
                    value={sForm.ticketPrice}
                    onChange={e => setSForm({ ...sForm, ticketPrice: e.target.value })} />
                </F>
                <F label="Total Seats *">
                  <input required type="number" placeholder="100" className="input"
                    value={sForm.totalSeats}
                    onChange={e => setSForm({ ...sForm, totalSeats: e.target.value })} />
                </F>
              </div>
              <button type="submit" disabled={loading} className="btn-gold px-6 py-2.5 text-sm">
                {loading ? 'Adding…' : '+ Add Showtime'}
              </button>
            </form>
          </div>

          {/* Showtimes Table */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-dark-500 text-sm font-semibold">
              All Showtimes ({showtimes.length})
            </div>
            {showtimes.length === 0 ? (
              <p className="text-center text-gray-500 py-10 text-sm">
                No showtimes yet. Add one above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-dark-800 text-gray-500 text-[11px] uppercase tracking-wider">
                      {['Movie', 'Theatre', 'Date', 'Time', 'Price', 'Seats', 'Action'].map(h => (
                        <th key={h} className="text-left px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {showtimes.map((s, i) => (
                      <tr key={s.id}
                          className={`border-t border-dark-500/40 hover:bg-dark-700/40 transition-colors
                                      ${i % 2 === 1 ? 'bg-dark-800/20' : ''}`}>
                        <td className="px-4 py-3.5 font-medium max-w-[140px] truncate">{s.movieTitle}</td>
                        <td className="px-4 py-3.5 text-gray-400">{s.theatreName}</td>
                        <td className="px-4 py-3.5 text-gray-400">{s.showDate}</td>
                        <td className="px-4 py-3.5 text-gray-400">{s.showTime?.slice(0, 5)}</td>
                        <td className="px-4 py-3.5 text-gold font-semibold">₹{s.ticketPrice}</td>
                        <td className="px-4 py-3.5 text-gray-400">{s.availableSeats}/{s.totalSeats}</td>
                        <td className="px-4 py-3.5">
                          <button onClick={() => handleDeleteShowtime(s.id)} className="btn-danger">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {ToastUI}
    </div>
  )
}
