package com.chat.moviebooking.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MovieRequest {
    @NotBlank private String title;
    private String genre;
    private String language;
    private int duration;
    private String posterUrl;
    private double rating;
}
