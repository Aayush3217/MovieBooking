package com.chat.moviebooking.services;

import com.chat.moviebooking.dto.request.PaymentRequest;
import com.chat.moviebooking.dto.response.PaymentResponse;
import com.chat.moviebooking.entity.Booking;
import com.chat.moviebooking.entity.Payment;
import com.chat.moviebooking.repository.BookingRepository;
import com.chat.moviebooking.repository.PaymentRepository;
import com.chat.moviebooking.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    // Pay for booking
    @Transactional
    public PaymentResponse makePayment(PaymentRequest request, String userEmail) {

        // Get the booking
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Only the booking owner can pay
        if(!booking.getUser().getEmail().equals(userEmail)){
            throw new RuntimeException("You can only pay for your own bookings");
        }

        // Cannot pay for a cancelled booking
        if(booking.getStatus().equals("Cancelled")){
            throw new RuntimeException("Cannot pay for a cancelled booking");
        }

        // Check if already paid
        paymentRepository.findByBookingId(booking.getId()).ifPresent(p->{
            if(p.getStatus().equals("SUCCESS")){
                throw new RuntimeException("Booking is already paid");
            }
        });

        // Check duplicated transaction ID
        if(paymentRepository.findByTransactionId(request.getTransactionId()).isPresent()){
            throw new RuntimeException("Duplicate transaction ID");
        }

        // Save payment
        Payment payment = Payment.builder()
                .booking(booking)
                .amount(booking.getTotalAmount())
                .paymentMethod(request.getPaymentMethod().toUpperCase())
                .transactionId(request.getTransactionId())
                .status("SUCCESS")
                .paidAt(LocalDateTime.now())
                .build();
        paymentRepository.save(payment);

        // Mark booking as PAID
        booking.setStatus("PAID");
        bookingRepository.save(booking);
        return toResponse(payment);
    }

    // ── Refund a payment
    @Transactional
    public PaymentResponse refundPayment(Long bookingId, String userEmail){
        // Get the booking
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Only the owner can request refund
        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new RuntimeException("You can only refund your own payments");
        }

        // Get the payment
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new RuntimeException("No payment found for this booking"));

        // Can only refund a successful payment
        if (!payment.getStatus().equals("SUCCESS")) {
            throw new RuntimeException("Only successful payments can be refunded");
        }

        // Process refund
        payment.setStatus("REFUNDED");
        paymentRepository.save(payment);

        // Free up seats and mark booking cancelled
        Booking b = payment.getBooking();
        b.getShowtime().setBookedSeats(
                b.getShowtime().getBookedSeats() - b.getNumberOfSeats()
        );
        b.setStatus("CANCELLED");
        bookingRepository.save(b);
        return toResponse(payment);
    }

    // ── Get payment by booking ID ────────────────────────────
    public PaymentResponse getPaymentByBookingId(Long bookingId) {
        Payment payment = paymentRepository.findByBookingId(bookingId)
                .orElseThrow(() -> new RuntimeException("No payment found for booking: " + bookingId));
        return toResponse(payment);
    }

    // ── Get all my payments ──────────────────────────────────
    public List<PaymentResponse> getMyPayments(String userEmail) {
        var user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return paymentRepository.findByBookingUserId(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // ── Convert entity → DTO ─────────────────────────────────
    private PaymentResponse toResponse(Payment p) {
        PaymentResponse res = new PaymentResponse();
        res.setId(p.getId());
        res.setBookingId(p.getBooking().getId());
        res.setMovieTitle(p.getBooking().getShowtime().getMovie().getTitle());
        res.setTheatreName(p.getBooking().getShowtime().getTheatreName());
        res.setAmount(p.getAmount());
        res.setPaymentMethod(p.getPaymentMethod());
        res.setStatus(p.getStatus());
        res.setTransactionId(p.getTransactionId());
        res.setPaidAt(p.getPaidAt());
        return res;
    }
}
