package com.chat.moviebooking.repository;

import com.chat.moviebooking.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Get payment by booking ID
    Optional<Payment> findByBookingId(Long bookingId);

    // Get payment by transaction ID
    Optional<Payment> findByTransactionId(String transactionId);

    // Get all payments by user (via booking -> user)
    List<Payment> findByBookingUserId(Long userId);
}
