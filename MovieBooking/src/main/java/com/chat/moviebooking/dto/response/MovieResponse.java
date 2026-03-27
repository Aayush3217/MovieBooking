package com.chat.moviebooking.dto.response;

import lombok.Data;

@Data
public class MovieResponse {
    private Long id;
    private String title;
    private String genre;
    private String language;
    private int duration;
    private String posterUrl;
    private double rating;
}
