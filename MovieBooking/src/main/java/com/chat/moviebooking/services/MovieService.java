package com.chat.moviebooking.services;

import com.chat.moviebooking.dto.request.MovieRequest;
import com.chat.moviebooking.dto.response.MovieResponse;
import com.chat.moviebooking.entity.Movie;
import com.chat.moviebooking.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;

    // Get all movies
    public List<MovieResponse> getAllMovies(){
        return movieRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get single movie by ID
    public MovieResponse getMovieById(Long id) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + id));
        return toResponse(movie);
    }

    // Search movies by title
    public List<MovieResponse> searchByTitle(String title) {
        return movieRepository.findByTitleContainingIgnoreCase(title)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get movies by genre
    public List<MovieResponse> getByGenre(String genre) {
        return movieRepository.findByGenre(genre)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Admin: add movie
    public MovieResponse addMovie(MovieRequest request){
        Movie movie = Movie.builder()
                .title(request.getTitle())
                .genre(request.getGenre())
                .language(request.getLanguage())
                .duration(request.getDuration())
                .posterUrl(request.getPosterUrl())
                .rating(request.getRating())
                .build();
        return toResponse(movieRepository.save(movie));
    }

    // Admin: update movie
    public MovieResponse updateMovie(Long id, MovieRequest request) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + id));
        movie.setTitle(request.getTitle());
        movie.setGenre(request.getGenre());
        movie.setLanguage(request.getLanguage());
        movie.setDuration(request.getDuration());
        movie.setPosterUrl(request.getPosterUrl());
        movie.setRating(request.getRating());
        return toResponse(movieRepository.save(movie));
    }

    // Admin: delete movie
    public void deleteMovie(Long id) {
        if (!movieRepository.existsById(id)) {
            throw new RuntimeException("Movie not found with id: " + id);
        }
        movieRepository.deleteById(id);
    }

    // Convert entity to response DTO
    private MovieResponse toResponse(Movie movie) {
        MovieResponse response = new MovieResponse();
        response.setId(movie.getId());
        response.setTitle(movie.getTitle());
        response.setGenre(movie.getGenre());
        response.setLanguage(movie.getLanguage());
        response.setDuration(movie.getDuration());
        response.setPosterUrl(movie.getPosterUrl());
        response.setRating(movie.getRating());
        return response;
    }
}
