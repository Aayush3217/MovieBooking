package com.chat.moviebooking.dto.response;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ShowtimeResponse {
    private Long id;
    private Long movieId;
    private String movieTitle;
    private String theatreName;
    private String screenName;
    private LocalDate showDate;
    private LocalTime showTime;
    private double ticketPrice;
    private int totalSeats;
    private int availableSeats;
}
