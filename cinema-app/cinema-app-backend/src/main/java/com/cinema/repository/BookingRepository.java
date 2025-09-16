package com.cinema.repository;

import com.cinema.entity.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {
    
    /**
     * Find booking by booking ID
     */
    Optional<Booking> findByBookingId(String bookingId);
    
    /**
     * Find bookings by user ID (MongoDB uses String IDs)
     */
    List<Booking> findByUserId(String userId);
    
    /**
     * Find bookings by movie ID (MongoDB uses String IDs)
     */
    List<Booking> findByMovieId(String movieId);
    
    /**
     * Find bookings by payment status
     */
    List<Booking> findByPaymentStatus(Booking.PaymentStatus paymentStatus);
    
    /**
     * Find bookings by booking status
     */
    List<Booking> findByBookingStatus(Booking.BookingStatus bookingStatus);
    
    /**
     * Find bookings by date
     */
    List<Booking> findByDate(String date);
    
    /**
     * Find bookings by date and showtime
     */
    List<Booking> findByDateAndShowtime(String date, String showtime);
    
    /**
     * Find user's bookings ordered by creation date (most recent first)
     */
    @Query(value = "{ 'userId': ?0 }", sort = "{ 'createdAt': -1 }")
    List<Booking> findByUserIdOrderByCreatedAtDesc(String userId);
    
    /**
     * Find confirmed bookings by user
     */
    @Query("{ 'userId': ?0, 'bookingStatus': 'CONFIRMED' }")
    List<Booking> findConfirmedBookingsByUserId(String userId);
    
    /**
     * Find bookings for a specific movie and date
     */
    @Query("{ 'movieId': ?0, 'date': ?1 }")
    List<Booking> findByMovieIdAndDate(String movieId, String date);
    
    /**
     * Get booked seats for a specific schedule
     */
    @Query(value = "{ 'scheduleId': ?0, 'bookingStatus': 'CONFIRMED' }", fields = "{ 'seats': 1, '_id': 0 }")
    List<Booking> findBookedSeatsByScheduleId(String scheduleId);
    
    /**
     * Count confirmed bookings for a schedule
     */
    long countByScheduleIdAndBookingStatus(String scheduleId, Booking.BookingStatus bookingStatus);
    
    /**
     * Find recent bookings (last 30 days)
     */
    @Query(value = "{ 'createdAt': { $gte: ?0 } }", sort = "{ 'createdAt': -1 }")
    List<Booking> findRecentBookings(LocalDateTime startDate);
    
    // Note: For aggregation operations like SUM, we'll need to implement custom methods
    // or handle them in service layer. MongoDB aggregation is different from JPA
    
    /**
     * Count bookings by status - using method query
     */
    long countByBookingStatus(Booking.BookingStatus bookingStatus);
    
    /**
     * Find all bookings ordered by creation date (most recent first) - using method query
     */
    List<Booking> findAllByOrderByCreatedAtDesc();
}
