package com.chat.moviebooking.controller;

import com.chat.moviebooking.dto.request.ShowtimeRequest;
import com.chat.moviebooking.dto.response.ApiResponse;
import com.chat.moviebooking.dto.response.ShowtimeResponse;
import com.chat.moviebooking.services.ShowtimeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/showtimes")
@RequiredArgsConstructor
public class ShowtimeController {

    private final ShowtimeService showtimeService;

    // GET /api/showtimes  (all showtimes - public)
    @GetMapping
    public ResponseEntity<ApiResponse<List<ShowtimeResponse>>> getAllShowtimes() {
        return ResponseEntity.ok(ApiResponse.success("Showtimes fetched", showtimeService.getAllShowtimes()));
    }

    // GET /api/showtimes/today  (public)
    @GetMapping("/today")
    public ResponseEntity<ApiResponse<List<ShowtimeResponse>>> getTodayShowtimes() {
        return ResponseEntity.ok(ApiResponse.success("Today's showtimes", showtimeService.getShowtimesToday()));
    }

    // GET /api/showtimes/{id}  (public)
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ShowtimeResponse>> getShowtimeById(@PathVariable Long id){
        return ResponseEntity.ok(ApiResponse.success("Showtime fetched", showtimeService.getShowtimeById(id)));
    }

    // GET /api/showtimes/movie/{movieId}  (public)
    @GetMapping("/movie/{movieId}")
    public ResponseEntity<ApiResponse<List<ShowtimeResponse>>> getByMovie(@PathVariable Long movieId) {
        return ResponseEntity.ok(ApiResponse.success("Showtimes fetched", showtimeService.getShowtimesByMovie(movieId)));
    }

    // POST /api/showtimes  (ADMIN only)
    @PostMapping
    public ResponseEntity<ApiResponse<ShowtimeResponse>> addShowtime(
            @Valid @RequestBody ShowtimeRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Showtime added", showtimeService.addShowtime(request)));
    }

    // DELETE /api/showtimes/{id}  (ADMIN only)
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteShowtime(@PathVariable Long id) {
        showtimeService.deleteShowtime(id);
        return ResponseEntity.ok(ApiResponse.success("Showtime deleted", null));
    }

}
