package com.chat.moviebooking.repository;

import com.chat.moviebooking.entity.Booking;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByShowtimeId(Long showtimeId);
    Optional<Booking> findByBookingRef(String bookingRef);
}
