package com.chat.moviebooking.dto.response;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class BookingResponse {
    private Long id;
    private String bookingRef;      // e.g. BK-20240317-0042
    private String movieTitle;
    private String movieGenre;
    private String movieLanguage;
    private String posterUrl;
    private String theatreName;
    private String screenName;
    private LocalDate showDate;
    private LocalTime showTime;
    private int numberOfSeats;
    private double totalAmount;
    private String status;
    private String paymentStatus;
    private LocalDateTime bookedAt;
    private String userName;
    private String userEmail;
}
