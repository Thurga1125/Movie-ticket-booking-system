// src/main/java/com/cinema/controller/MovieController.java
package com.cinema.controller;

import com.cinema.entity.Movie;
import com.cinema.service.MovieService;
import com.cinema.service.FileUploadService;
import com.cinema.dto.MovieDTO;
import com.cinema.dto.ResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for Movie management
 */
@RestController
@RequestMapping("/movies")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class MovieController {
    
    private final MovieService movieService;
    private final FileUploadService fileUploadService;
    
    /**
     * Get all active movies
     */
    @GetMapping
    public ResponseEntity<ResponseDTO<List<MovieDTO>>> getAllMovies() {
        try {
            List<MovieDTO> movies = movieService.getAllActiveMovies();
            return ResponseEntity.ok(ResponseDTO.success(movies, "Movies retrieved successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ResponseDTO.error("Failed to retrieve movies: " + e.getMessage()));
        }
    }
    
    /**
     * Get movie by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<MovieDTO>> getMovieById(@PathVariable Long id) {
        try {
            MovieDTO movie = movieService.getMovieById(id);
            if (movie != null) {
                return ResponseEntity.ok(ResponseDTO.success(movie, "Movie retrieved successfully"));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ResponseDTO.error("Movie not found with ID: " + id));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ResponseDTO.error("Failed to retrieve movie: " + e.getMessage()));
        }
    }
    
    /**
     * Create new movie (Admin only)
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ResponseDTO<MovieDTO>> createMovie(@Valid @RequestBody MovieDTO movieDTO) {
        try {
            MovieDTO createdMovie = movieService.createMovie(movieDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ResponseDTO.success(createdMovie, "Movie created successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ResponseDTO.error("Failed to create movie: " + e.getMessage()));
        }
    }
    
    /**
     * Update movie (Admin only)
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ResponseDTO<MovieDTO>> updateMovie(@PathVariable Long id, 
                                                           @Valid @RequestBody MovieDTO movieDTO) {
        try {
            MovieDTO updatedMovie = movieService.updateMovie(id, movieDTO);
            if (updatedMovie != null) {
                return ResponseEntity.ok(ResponseDTO.success(updatedMovie, "Movie updated successfully"));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ResponseDTO.error("Movie not found with ID: " + id));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ResponseDTO.error("Failed to update movie: " + e.getMessage()));
        }
    }
    
    /**
     * Delete movie (Admin only)
     */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ResponseDTO<String>> deleteMovie(@PathVariable Long id) {
        try {
            boolean deleted = movieService.deleteMovie(id);
            if (deleted) {
                return ResponseEntity.ok(ResponseDTO.success(null, "Movie deleted successfully"));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(ResponseDTO.error("Movie not found with ID: " + id));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ResponseDTO.error("Failed to delete movie: " + e.getMessage()));
        }
    }
    
    /**
     * Upload movie image (Admin only)
     */
    @PostMapping("/upload-image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ResponseDTO<Map<String, String>>> uploadImage(@RequestParam("image") MultipartFile file) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(ResponseDTO.error("Please select a file to upload"));
            }
            
            // Validate file type
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(ResponseDTO.error("Please upload a valid image file"));
            }
            
            // Validate file size (5MB max)
            long maxSize = 5 * 1024 * 1024; // 5MB
            if (file.getSize() > maxSize) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(ResponseDTO.error("File size cannot exceed 5MB"));
            }
            
            // Upload file and get URL
            String imageUrl = fileUploadService.uploadFile(file, "movies");
            
            Map<String, String> response = Map.of("imageUrl", imageUrl);
            return ResponseEntity.ok(ResponseDTO.success(response, "Image uploaded successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ResponseDTO.error("Failed to upload image: " + e.getMessage()));
        }
    }
    
    /**
     * Search movies by title or genre
     */
    @GetMapping("/search")
    public ResponseEntity<ResponseDTO<List<MovieDTO>>> searchMovies(@RequestParam String query) {
        try {
            List<MovieDTO> movies = movieService.searchMovies(query);
            return ResponseEntity.ok(ResponseDTO.success(movies, "Search completed successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ResponseDTO.error("Search failed: " + e.getMessage()));
        }
    }
}
