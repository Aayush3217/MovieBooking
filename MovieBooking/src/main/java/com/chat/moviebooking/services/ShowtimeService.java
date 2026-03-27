package com.chat.moviebooking.services;

import com.chat.moviebooking.dto.request.ShowtimeRequest;
import com.chat.moviebooking.dto.response.ShowtimeResponse;
import com.chat.moviebooking.entity.Movie;
import com.chat.moviebooking.entity.Showtime;
import com.chat.moviebooking.repository.MovieRepository;
import com.chat.moviebooking.repository.ShowtimeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShowtimeService {

    private final ShowtimeRepository showtimeRepository;
    private final MovieRepository movieRepository;

    // Get all showtimes
    public List<ShowtimeResponse> getAllShowtimes() {
        return showtimeRepository.findAll()
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get showtimes for a specific movie
    public List<ShowtimeResponse> getShowtimesByMovie(Long movieId) {
        return showtimeRepository.findByMovieId(movieId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get showtimes for today
    public List<ShowtimeResponse> getShowtimesToday() {
        return showtimeRepository.findByShowDate(LocalDate.now())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get showtime by ID
    public ShowtimeResponse getShowtimeById(Long id) {
        Showtime showtime = findById(id);
        return toResponse(showtime);
    }

    // Admin: add showtime
    public ShowtimeResponse addShowtime(ShowtimeRequest request){
        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + request.getMovieId()));

        Showtime showtime = Showtime.builder()
                .movie(movie)
                .theatreName(request.getTheatreName())
                .screenName(request.getScreenName())
                .showDate(request.getShowDate())
                .showTime(request.getShowTime())
                .ticketPrice(request.getTicketPrice())
                .totalSeats(request.getTotalSeats())
                .bookedSeats(0)
                .build();
        return toResponse(showtimeRepository.save(showtime));
    }

    // Admin: delete showtime
    public void deleteShowtime(Long id) {
        if (!showtimeRepository.existsById(id)) {
            throw new RuntimeException("Showtime not found with id: " + id);
        }
        showtimeRepository.deleteById(id);
    }

    public Showtime findById(Long id) {
        return showtimeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Showtime not found with id: " + id));
    }

    // Convert entity to response DTO
    private ShowtimeResponse toResponse(Showtime s) {
        ShowtimeResponse response = new ShowtimeResponse();
        response.setId(s.getId());
        response.setMovieId(s.getMovie().getId());
        response.setMovieTitle(s.getMovie().getTitle());
        response.setTheatreName(s.getTheatreName());
        response.setScreenName(s.getScreenName());
        response.setShowDate(s.getShowDate());
        response.setShowTime(s.getShowTime());
        response.setTicketPrice(s.getTicketPrice());
        response.setTotalSeats(s.getTotalSeats());
        response.setAvailableSeats(s.getTotalSeats() - s.getBookedSeats());
        return response;
    }

}
