package com.chat.moviebooking.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Each booking has exactly one payment
    @OneToOne
    @JoinColumn(name = "booking_id", nullable = false, unique = true)
    private Booking booking;

    private double amount;

    // UPI, CARD, NETBANKING, WALLET
    @Column(name = "payment_method")
    private String paymentMethod;

    // SUCCESS, FAILED, REFUNDED
    private String status;

    // Transaction ID from payment gateway (or manual for testing)
    @Column(name = "transaction_id", unique = true)
    private String transactionId;

    @Column(name = "paid_at")
    private LocalDateTime paidAt;

    @PrePersist
    public void prePersist() {
        if (paidAt == null) paidAt = LocalDateTime.now();
        if (status == null) status = "SUCCESS";
    }
}
