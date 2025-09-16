// src/main/java/com/cinema/entity/Movie.java
package com.cinema.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Movie entity representing a movie in the cinema system
 */
@Entity
@Table(name = "movies")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Movie {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Movie title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    @Column(name = "title", nullable = false)
    private String title;
    
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;
    
    @Size(max = 100, message = "Genre cannot exceed 100 characters")
    @Column(name = "genre")
    private String genre;
    
    @Size(max = 255, message = "Director name cannot exceed 255 characters")
    @Column(name = "director")
    private String director;
    
    @Size(max = 50, message = "Release date cannot exceed 50 characters")
    @Column(name = "release_date")
    private String releaseDate;
    
    @Size(max = 100, message = "Platform cannot exceed 100 characters")
    @Column(name = "platform")
    private String platform;
    
    @Size(max = 10, message = "Rating cannot exceed 10 characters")
    @Column(name = "rating")
    private String rating;
    
    @Size(max = 20, message = "Duration cannot exceed 20 characters")
    @Column(name = "duration")
    private String duration;
    
    @Size(max = 10, message = "Year cannot exceed 10 characters")
    @Column(name = "year")
    private String year;
    
    @DecimalMin(value = "0.0", message = "Stars rating cannot be negative")
    @DecimalMax(value = "5.0", message = "Stars rating cannot exceed 5.0")
    @Column(name = "stars", precision = 2, scale = 1)
    private BigDecimal stars;
    
    @Size(max = 500, message = "Image URL cannot exceed 500 characters")
    @Column(name = "image_url")
    private String imageUrl;
    
    @Size(max = 500, message = "Banner URL cannot exceed 500 characters")
    @Column(name = "banner_url")
    private String bannerUrl;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
    
    // Relationships
    @OneToMany(mappedBy = "movie", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<CastMember> castMembers;
    
    @OneToMany(mappedBy = "movie", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Schedule> schedules;
    
    // Helper methods
    public void addCastMember(CastMember castMember) {
        castMembers.add(castMember);
        castMember.setMovie(this);
    }
    
    public void removeCastMember(CastMember castMember) {
        castMembers.remove(castMember);
        castMember.setMovie(null);
    }
}
