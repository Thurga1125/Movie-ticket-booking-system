package com.cinema.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "schedules")
public class Schedule {
    
    @Id
    private String id;
    
    @NotNull(message = "Movie ID is required")
    @Field("movie_id")
    @Indexed
    private String movieId; // Reference to Movie document
    
    @NotBlank(message = "Date is required")
    @Indexed
    private String date;
    
    @NotBlank(message = "Showtime is required")
    @Indexed
    private String showtime;
    
    @NotBlank(message = "Hall is required")
    @Indexed
    private String hall;
    
    @NotNull(message = "Price is required")
    private Double price;
    
    @Field("available_seats")
    private Integer availableSeats = 100; // Default capacity
    
    @Field("total_seats")
    private Integer totalSeats = 100; // Default total seats
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    // In MongoDB, we'll store booking IDs as references
    @JsonIgnore
    private List<String> bookingIds;
    
    // Constructors
    public Schedule() {
        this.createdAt = LocalDateTime.now();
    }
    
    public Schedule(String movieId, String date, String showtime, String hall, Double price) {
        this();
        this.movieId = movieId;
        this.date = date;
        this.showtime = showtime;
        this.hall = hall;
        this.price = price;
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getMovieId() {
        return movieId;
    }
    
    public void setMovieId(String movieId) {
        this.movieId = movieId;
    }
    
    public String getDate() {
        return date;
    }
    
    public void setDate(String date) {
        this.date = date;
    }
    
    public String getShowtime() {
        return showtime;
    }
    
    public void setShowtime(String showtime) {
        this.showtime = showtime;
    }
    
    public String getHall() {
        return hall;
    }
    
    public void setHall(String hall) {
        this.hall = hall;
    }
    
    public Double getPrice() {
        return price;
    }
    
    public void setPrice(Double price) {
        this.price = price;
    }
    
    public Integer getAvailableSeats() {
        return availableSeats;
    }
    
    public void setAvailableSeats(Integer availableSeats) {
        this.availableSeats = availableSeats;
    }
    
    public Integer getTotalSeats() {
        return totalSeats;
    }
    
    public void setTotalSeats(Integer totalSeats) {
        this.totalSeats = totalSeats;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public List<String> getBookingIds() {
        return bookingIds;
    }
    
    public void setBookingIds(List<String> bookingIds) {
        this.bookingIds = bookingIds;
    }
    
}
