package com.chat.moviebooking.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ShowtimeRequest {
    @NotNull  private Long movieId;
    @NotBlank private String theatreName;
    @NotBlank private String screenName;
    @NotNull  private LocalDate showDate;
    @NotNull  private LocalTime showTime;
    @Positive private double ticketPrice;
    @Positive private int totalSeats;
}
