package com.chat.moviebooking.services;

import com.chat.moviebooking.dto.request.BookingRequest;
import com.chat.moviebooking.dto.response.BookingResponse;
import com.chat.moviebooking.entity.Booking;
import com.chat.moviebooking.entity.Showtime;
import com.chat.moviebooking.entity.User;
import com.chat.moviebooking.repository.BookingRepository;
import com.chat.moviebooking.repository.ShowtimeRepository;
import com.chat.moviebooking.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ShowtimeRepository showtimeRepository;
    private final UserRepository userRepository;

    // create a booking
    @Transactional
    public BookingResponse createBooking(BookingRequest request, String userEmail){
        // Get the logged-in user
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(()-> new RuntimeException("User not found"));

        // Get the showtime
        Showtime showtime = showtimeRepository.findById(request.getShowtimeId())
                .orElseThrow(()->new RuntimeException("Showtime not found"));

        // Check seat availability
        int available = showtime.getTotalSeats() - showtime.getBookedSeats();
        if(request.getNumberOfSeats() > available){
            throw new RuntimeException("Only " + available + " seats available");
        }

        // Calculate total price
        double total = request.getNumberOfSeats() * showtime.getTicketPrice();

        // Create booking
        Booking booking = Booking.builder()
                .user(user)
                .showtime(showtime)
                .numberOfSeats(request.getNumberOfSeats())
                .totalAmount(total)
                .status("CONFIRMED")
                .build();
        bookingRepository.save(booking);

        //update booked seats count
        showtime.setBookedSeats(showtime.getBookedSeats() + request.getNumberOfSeats());
        showtimeRepository.save(showtime);
        return toResponse(booking);
    }

    // Get all booking for logged-in user
    public List<BookingResponse> getMyBookings(String userEmail){
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(()->new RuntimeException("User not found"));
        return bookingRepository.findByUserId(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // Get single booking ticket by ID
    public BookingResponse getTicket(Long bookingId, String userEmail){
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(()->new RuntimeException("Booking not found"));

        //Only owner can view their ticket
        if(!booking.getUser().getEmail().equals(userEmail)){
            throw new RuntimeException("Access denied");
        }
        return toResponse(booking);
    }

    // Get ticket by booking reference (public shareable link)
    public BookingResponse getTicketByRef(String bookingRef) {
        Booking booking = bookingRepository.findByBookingRef(bookingRef)
                .orElseThrow(() -> new RuntimeException("Ticket not found: " + bookingRef));
        return toResponse(booking);
    }

    // Cancel a booking
    @Transactional
    public BookingResponse cancelBooking(Long bookingId, String userEmail){
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(()->new RuntimeException("Booking not found"));

        // Only the owner can cancel
        if(!booking.getUser().getEmail().equals(userEmail)){
            throw new RuntimeException("You can only cancel your own bookings");
        }

        if(booking.getStatus().equals("CANCELLED")){
            throw new RuntimeException("Booking is already cancelled");
        }

        // Free up the seats
        Showtime showtime = booking.getShowtime();
        showtime.setBookedSeats(showtime.getBookedSeats() - booking.getNumberOfSeats());
        showtimeRepository.save(showtime);

        //Update booking status
        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);
        return toResponse(booking);
    }

    // Convert entity to response DTO
    public BookingResponse toResponse(Booking b) {
        BookingResponse r = new BookingResponse();
        r.setId(b.getId());
        r.setBookingRef(b.getBookingRef());
        r.setMovieTitle(b.getShowtime().getMovie().getTitle());
        r.setMovieGenre(b.getShowtime().getMovie().getGenre());
        r.setMovieLanguage(b.getShowtime().getMovie().getLanguage());
        r.setPosterUrl(b.getShowtime().getMovie().getPosterUrl());
        r.setTheatreName(b.getShowtime().getTheatreName());
        r.setScreenName(b.getShowtime().getScreenName());
        r.setShowDate(b.getShowtime().getShowDate());
        r.setShowTime(b.getShowtime().getShowTime());
        r.setNumberOfSeats(b.getNumberOfSeats());
        r.setTotalAmount(b.getTotalAmount());
        r.setStatus(b.getStatus());
        r.setBookedAt(b.getBookedAt());
        r.setUserName(b.getUser().getName());
        r.setUserEmail(b.getUser().getEmail());
        return r;
    }
}
