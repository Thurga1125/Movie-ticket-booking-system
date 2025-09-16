// src/main/java/com/cinema/dto/MovieDTO.java
package com.cinema.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Data Transfer Object for Movie entity
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MovieDTO {
    
    private Long id;
    
    @NotBlank(message = "Movie title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    private String title;
    
    private String description;
    
    @Size(max = 100, message = "Genre cannot exceed 100 characters")
    private String genre;
    
    @Size(max = 255, message = "Director name cannot exceed 255 characters")
    private String director;
    
    @Size(max = 50, message = "Release date cannot exceed 50 characters")
    private String releaseDate;
    
    @Size(max = 100, message = "Platform cannot exceed 100 characters")
    private String platform;
    
    @Size(max = 10, message = "Rating cannot exceed 10 characters")
    private String rating;
    
    @Size(max = 20, message = "Duration cannot exceed 20 characters")
    private String duration;
    
    @Size(max = 10, message = "Year cannot exceed 10 characters")
    private String year;
    
    @DecimalMin(value = "0.0", message = "Stars rating cannot be negative")
    @DecimalMax(value = "5.0", message = "Stars rating cannot exceed 5.0")
    private BigDecimal stars;
    
    @Size(max = 500, message = "Image URL cannot exceed 500 characters")
    private String imageUrl;
    
    @Size(max = 500, message = "Banner URL cannot exceed 500 characters")
    private String bannerUrl;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Boolean isActive;
    
    // Related data
    private List<CastMemberDTO> castMembers;
    private List<ScheduleDTO> schedules;
    
    // Constructor for basic movie data (used in listings)
    public MovieDTO(Long id, String title, String description, String genre, String director, 
                   String releaseDate, String platform, String rating, String duration, 
                   String year, BigDecimal stars, String imageUrl) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.genre = genre;
        this.director = director;
        this.releaseDate = releaseDate;
        this.platform = platform;
        this.rating = rating;
        this.duration = duration;
        this.year = year;
        this.stars = stars;
        this.imageUrl = imageUrl;
        this.isActive = true;
    }
}
