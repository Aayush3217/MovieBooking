package com.chat.moviebooking.controller;

import com.chat.moviebooking.dto.request.MovieRequest;
import com.chat.moviebooking.dto.response.ApiResponse;
import com.chat.moviebooking.dto.response.MovieResponse;
import com.chat.moviebooking.repository.MovieRepository;
import com.chat.moviebooking.services.MovieService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;

    // GET /api/movies  (public)
    // GET /api/movies?title=abc  (search)
    // GET /api/movies?genre=Action  (filter)
    @GetMapping
    public ResponseEntity<ApiResponse<List<MovieResponse>>> getMovies(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String genre
    ){
        List<MovieResponse>  movies;
        if(title!=null) {
            movies = movieService.searchByTitle(title);
        }else if(genre!=null) {
            movies = movieService.getByGenre(genre);
        }else{
            movies = movieService.getAllMovies();
        }
        return ResponseEntity.ok(ApiResponse.success("Movies fetched", movies));
    }

    // GET /api/movies/{id}  (public)
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MovieResponse>> getMovieById(@PathVariable Long id){
        return ResponseEntity.ok(ApiResponse.success("Movie fetched", movieService.getMovieById(id)));
    }

    // POST /api/movies  (ADMIN only)
    @PostMapping
    public ResponseEntity<ApiResponse<MovieResponse>> addMovie(@Valid @RequestBody MovieRequest movieRequest){
        return ResponseEntity.ok(ApiResponse.success("Movie added", movieService.addMovie(movieRequest)));
    }

    // PUT /api/movies/{id}  (ADMIN only)
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<MovieResponse>> updateMovie(
            @PathVariable Long id, @Valid @RequestBody MovieRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Movie updated", movieService.updateMovie(id, request)));
    }

    // DELETE /api/movies/{id}  (ADMIN only)
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return ResponseEntity.ok(ApiResponse.success("Movie deleted", null));
    }
}
