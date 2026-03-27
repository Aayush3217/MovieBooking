import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function MovieCard({ movie, delay = 0 }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/movies/${movie.id}`)}
      className="card group cursor-pointer overflow-hidden
                 hover:-translate-y-2 hover:border-gold/50 hover:shadow-gold
                 transition-all duration-300 animate-fade-up"
      style={{ animationDelay: `${delay}s`, animationFillMode: 'both' }}
    >
      {/* Poster */}
      <div className="relative h-60 bg-dark-600 overflow-hidden">
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => { e.target.style.display = 'none' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl
                          bg-gradient-to-br from-dark-600 to-dark-800">
            🎬
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/65 flex items-center justify-center
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-gold text-dark-900 font-bold text-sm px-5 py-2.5 rounded-xl
                           translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
            Book Now
          </span>
        </div>

        {/* Rating */}
        <div className="absolute top-2.5 right-2.5 bg-black/80 border border-gold/30
                        text-gold text-[11px] font-bold px-2.5 py-1 rounded-full">
          ⭐ {movie.rating}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-2 truncate">{movie.title}</h3>
        <div className="flex gap-1.5 flex-wrap mb-2">
          {movie.genre    && <span className="tag-gold">{movie.genre}</span>}
          {movie.language && <span className="tag-flame">{movie.language}</span>}
        </div>
        <p className="text-[11px] text-gray-500">⏱ {movie.duration} min</p>
      </div>
    </div>
  )
}
