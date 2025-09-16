package com.cinema.entity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "bookings")
public class Booking {
    
    @Id
    private String id;
    
    @NotNull(message = "User ID is required")
    @Field("user_id")
    @Indexed
    private String userId;
    
    @NotNull(message = "Movie ID is required")
    @Field("movie_id")
    @Indexed
    private String movieId;
    
    @NotNull(message = "Schedule ID is required")
    @Field("schedule_id")
    @Indexed
    private String scheduleId;
    
    @NotBlank(message = "Movie title is required")
    @Field("movie_title")
    private String movieTitle;
    
    @NotBlank(message = "Movie image is required")
    @Field("movie_image")
    private String movieImage;
    
    @NotBlank(message = "Date is required")
    @Indexed
    private String date;
    
    @NotBlank(message = "Showtime is required")
    private String showtime;
    
    private List<String> seats;
    
    @NotNull(message = "Total price is required")
    @Field("total_price")
    private Double totalPrice;
    
    @Field("payment_status")
    @Indexed
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;
    
    @Field("booking_status")
    @Indexed
    private BookingStatus bookingStatus = BookingStatus.CONFIRMED;
    
    @Field("booking_id")
    @Indexed(unique = true)
    private String bookingId;
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    // Payment ID reference (instead of embedded document)
    @Field("payment_id")
    private String paymentId;
    
    public enum PaymentStatus {
        PENDING, COMPLETED, FAILED
    }
    
    public enum BookingStatus {
        CONFIRMED, CANCELLED
    }
    
    // Constructors
    public Booking() {
        this.createdAt = LocalDateTime.now();
        generateBookingId();
    }
    
    // Method to generate unique booking ID
    private void generateBookingId() {
        if (this.bookingId == null) {
            LocalDateTime now = LocalDateTime.now();
            String year = String.valueOf(now.getYear());
            String month = String.format("%02d", now.getMonthValue());
            String day = String.format("%02d", now.getDayOfMonth());
            int random = (int) (1000 + Math.random() * 9000); // 4-digit random number
            
            this.bookingId = String.format("BK-%s%s%s-%d", year, month, day, random);
        }
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getUserId() {
        return userId;
    }
    
    public void setUserId(String userId) {
        this.userId = userId;
    }
    
    public String getMovieId() {
        return movieId;
    }
    
    public void setMovieId(String movieId) {
        this.movieId = movieId;
    }
    
    public String getScheduleId() {
        return scheduleId;
    }
    
    public void setScheduleId(String scheduleId) {
        this.scheduleId = scheduleId;
    }
    
    public String getMovieTitle() {
        return movieTitle;
    }
    
    public void setMovieTitle(String movieTitle) {
        this.movieTitle = movieTitle;
    }
    
    public String getMovieImage() {
        return movieImage;
    }
    
    public void setMovieImage(String movieImage) {
        this.movieImage = movieImage;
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
    
    public List<String> getSeats() {
        return seats;
    }
    
    public void setSeats(List<String> seats) {
        this.seats = seats;
    }
    
    public Double getTotalPrice() {
        return totalPrice;
    }
    
    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }
    
    public PaymentStatus getPaymentStatus() {
        return paymentStatus;
    }
    
    public void setPaymentStatus(PaymentStatus paymentStatus) {
        this.paymentStatus = paymentStatus;
    }
    
    public BookingStatus getBookingStatus() {
        return bookingStatus;
    }
    
    public void setBookingStatus(BookingStatus bookingStatus) {
        this.bookingStatus = bookingStatus;
    }
    
    public String getBookingId() {
        return bookingId;
    }
    
    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public String getPaymentId() {
        return paymentId;
    }
    
    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }
}
