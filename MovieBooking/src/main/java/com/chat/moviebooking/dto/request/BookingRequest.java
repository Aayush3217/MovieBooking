package com.chat.moviebooking.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BookingRequest {
    @NotNull(message = "Showtime ID is required")
    private Long showtimeId;

    @Min(value = 1, message = "At least 1 seat required")
    @Max(value = 10, message = "Maximum 10 seats per booking")
    private int numberOfSeats;
}
