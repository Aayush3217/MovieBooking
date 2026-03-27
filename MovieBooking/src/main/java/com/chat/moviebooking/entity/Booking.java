package com.chat.moviebooking.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name="booking")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "showtime_id", nullable = false)
    private Showtime showtime;

    // Unique human-readable ticket reference e.g. BK-20240317-0042
    @Column(name = "booking_ref", unique = true)
    private String bookingRef;

    private int numberOfSeats;
    private double totalAmount;
    private String status; // CONFIRMED, CANCELLED

    @Column(updatable = false)
    private LocalDateTime bookedAt;

    @PrePersist
    public void prePersist() {
        bookedAt = LocalDateTime.now();
        if (status == null) status = "CONFIRMED";
        // Generate unique booking reference: BK-YYYYMMDD-XXXX
        if(bookingRef == null){
            String data = java.time.LocalDate.now()
                    .format(java.time.format.DateTimeFormatter.ofPattern("yyyyMMdd"));
            String rand = String.format("%04d", new java.util.Random().nextInt(9999));
            bookingRef = "BK-" + data + "-" + rand;
        }
    }
}
