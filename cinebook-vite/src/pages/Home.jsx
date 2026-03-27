import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.jsx'
import MovieCard from '../components/MovieCard.jsx'

export default function Home() {
  const [movies,  setMovies]  = useState([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')
  const [error,   setError]   = useState('')

  useEffect(() => {
    fetchMovies()
  }, [])

  // GET /api/movies
  const fetchMovies = async () => {
    try {
      setLoading(true)
      const response = await api.get('/movies')
      setMovies(response.data.data || [])
    } catch (error) {
      setError('Failed to load movies. Make sure backend is running.')
    } finally {
      setLoading(false)
    }
  }

  // GET /api/movies?title=query
  const handleSearch = async (e) => {
    const value = e.target.value
    setSearch(value)

    if (value.trim().length > 1) {
      try {
        const response = await api.get(`/movies?title=${value}`)
        setMovies(response.data.data || [])
      } catch (error) {
        console.error('Search failed:', error)
      }
    } else if (value === '') {
      fetchMovies()
    }
  }

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────── */}
      <div className="relative border-b border-dark-500 overflow-hidden py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-1/3 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-flame/4 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <p className="text-[11px] font-bold tracking-[5px] uppercase text-gold mb-4 animate-fade-up">
            Now Showing
          </p>

          <h1
            className="font-display leading-none tracking-wider mb-5 animate-fade-up"
            style={{ fontSize: 'clamp(54px,9vw,108px)', animationDelay: '0.08s', animationFillMode: 'both' }}
          >
            BOOK YOUR<br />
            <span className="text-gold">PERFECT SEAT</span>
          </h1>

          <p
            className="text-gray-500 text-base mb-8 max-w-xs animate-fade-up"
            style={{ animationDelay: '0.14s', animationFillMode: 'both' }}
          >
            Discover movies, pick your showtime, grab the best seats.
          </p>

          {/* Search */}
          <div
            className="flex items-center gap-3 bg-dark-700 border border-dark-400 rounded-full
                       px-5 py-3.5 max-w-md focus-within:border-gold transition-colors duration-200
                       animate-fade-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
          >
            <span className="shrink-0">🔍</span>
            <input
              type="text"
              placeholder="Search movies by title..."
              value={search}
              onChange={handleSearch}
              className="bg-transparent border-none text-white text-sm flex-1
                         placeholder-gray-600 focus:outline-none"
            />
            {search && (
              <button
                onClick={() => { setSearch(''); fetchMovies() }}
                className="text-gray-500 hover:text-white text-lg transition-colors"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Movies Grid ──────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-5 py-12">
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-xl font-semibold">
            {search ? `Results for "${search}"` : '🎬 All Movies'}
          </h2>
          <span className="text-xs text-gray-500 bg-dark-700 border border-dark-400 px-3 py-1 rounded-full">
            {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => <div key={i} className="skeleton h-80" />)}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">⚠️ {error}</p>
            <button onClick={fetchMovies} className="btn-gold px-6 py-2 text-sm">Retry</button>
          </div>
        ) : movies.length === 0 ? (
          <p className="text-center py-20 text-gray-500">
            No movies found{search ? ` for "${search}"` : ''}
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {movies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} delay={i * 0.05} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
