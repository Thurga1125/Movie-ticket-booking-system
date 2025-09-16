package com.cinema.controller;

import com.cinema.entity.Movie;
import com.cinema.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:3000")
public class MovieController {

    @Autowired
    private MovieRepository movieRepository;

    @GetMapping
    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable String id) {
        Optional<Movie> movie = movieRepository.findById(id);
        return movie.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public List<Movie> getMoviesByStatus(@PathVariable String status) {
        try {
            Movie.Status movieStatus = Movie.Status.valueOf(status.toUpperCase());
            return movieRepository.findByStatus(movieStatus);
        } catch (IllegalArgumentException e) {
            return List.of(); // Return empty list for invalid status
        }
    }

    @GetMapping("/now-playing")
    public List<Movie> getNowPlayingMovies() {
        return movieRepository.findByStatus(Movie.Status.NOW_PLAYING);
    }

    @GetMapping("/upcoming")
    public List<Movie> getUpcomingMovies() {
        return movieRepository.findByStatus(Movie.Status.UPCOMING);
    }

    // Simplified genres endpoint
    @GetMapping("/genres")
    public List<String> getAllGenres() {
        return movieRepository.findAll().stream()
            .map(Movie::getGenre)
            .distinct()
            .sorted()
            .collect(java.util.stream.Collectors.toList());
    }

    @PostMapping
    public Movie createMovie(@RequestBody Movie movie) {
        return movieRepository.save(movie);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Movie> updateMovie(@PathVariable String id, @RequestBody Movie movieDetails) {
        Optional<Movie> movieOptional = movieRepository.findById(id);
        
        if (movieOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Movie movie = movieOptional.get();
        movie.setTitle(movieDetails.getTitle());
        movie.setImage(movieDetails.getImage());
        movie.setBanner(movieDetails.getBanner());
        movie.setDirector(movieDetails.getDirector());
        movie.setDescription(movieDetails.getDescription());
        movie.setReleaseDate(movieDetails.getReleaseDate());
        movie.setPlatform(movieDetails.getPlatform());
        movie.setGenre(movieDetails.getGenre());
        movie.setRating(movieDetails.getRating());
        movie.setStars(movieDetails.getStars());
        movie.setDuration(movieDetails.getDuration());
        movie.setYear(movieDetails.getYear());
        movie.setStatus(movieDetails.getStatus());
        movie.setStarring(movieDetails.getStarring());
        movie.setTrailers(movieDetails.getTrailers());
        
        return ResponseEntity.ok(movieRepository.save(movie));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMovie(@PathVariable String id) {
        if (!movieRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        movieRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
