package com.chat.moviebooking.controller;

import com.chat.moviebooking.dto.request.BookingRequest;
import com.chat.moviebooking.dto.response.ApiResponse;
import com.chat.moviebooking.dto.response.BookingResponse;
import com.chat.moviebooking.services.BookingService;
import com.chat.moviebooking.services.QRCodeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final QRCodeService qrCodeService;

    // POST /api/bookings  — book seats (login required)
    @PostMapping
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
           @Valid @RequestBody BookingRequest request,
           @AuthenticationPrincipal String userEmail) {
        BookingResponse data = bookingService.createBooking(request, userEmail);
        return ResponseEntity.ok(ApiResponse.success("Booking confirmed!", data));
    }

    // GET /api/bookings/my  — get my bookings (login required)
    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(@AuthenticationPrincipal String userEmail) {
        return ResponseEntity.ok(ApiResponse.success("Your bookings", bookingService.getMyBookings(userEmail)));
    }

    // GET /api/bookings/{id}/ticket — get full ticket details (login required)
    @GetMapping("/{id}/ticket")
    public ResponseEntity<ApiResponse<BookingResponse>> getTicket(
            @PathVariable Long id,
            @AuthenticationPrincipal String userEmail) {
        BookingResponse ticket = bookingService.getTicket(id, userEmail);
        return ResponseEntity.ok(ApiResponse.success("Ticket details", ticket));
    }

    // GET /api/bookings/ref/{bookingRef}/ticket — get ticket by booking reference
    @GetMapping("/ref/{bookingRef}/ticket")
    public ResponseEntity<ApiResponse<BookingResponse>> getTicketByRef(
            @PathVariable String bookingRef) {
        BookingResponse ticket = bookingService.getTicketByRef(bookingRef);
        return ResponseEntity.ok(ApiResponse.success("Ticket details", ticket));
    }

    // GET /api/bookings/{id}/qr — get QR code as Base64 (login required)
    @GetMapping("/{id}/qr")
    public ResponseEntity<ApiResponse<Map<String, String>>> getQRCode(
            @PathVariable Long id,
            @AuthenticationPrincipal String userEmail) {

        BookingResponse ticket = bookingService.getTicket(id, userEmail);

        // QR encodes the booking reference + key details
        String qrContent = String.join("\n",
                "CineBook E-Ticket",
                "Ref: "     + ticket.getBookingRef(),
                "Movie: "   + ticket.getMovieTitle(),
                "Date: "    + ticket.getShowDate(),
                "Time: "    + ticket.getShowTime(),
                "Theatre: " + ticket.getTheatreName(),
                "Seats: "   + ticket.getNumberOfSeats(),
                "Name: "    + ticket.getUserName()
        );

        String qrBase64 = qrCodeService.generateQRCode(qrContent);

        return ResponseEntity.ok(ApiResponse.success("QR code generated",
                Map.of("qrCode", qrBase64,
                        "bookingRef", ticket.getBookingRef())));
    }

    // PUT /api/bookings/{id}/cancel  — cancel booking (login required)
    @PutMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<BookingResponse>> cancelBooking(@PathVariable Long id, @AuthenticationPrincipal String userEmail) {
        BookingResponse data = bookingService.cancelBooking(id, userEmail);
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled!", data));
    }
}
