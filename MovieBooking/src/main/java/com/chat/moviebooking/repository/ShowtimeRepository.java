package com.chat.moviebooking.repository;

import com.chat.moviebooking.entity.Showtime;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface ShowtimeRepository  extends JpaRepository<Showtime, Long> {
    List<Showtime> findByMovieId(Long movieId);
    List<Showtime> findByShowDate(LocalDate date);
    List<Showtime> findByMovieIdAndShowDate(Long movieId, LocalDate date);
}
