package com.cinema.repository;

import com.cinema.entity.Payment;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends MongoRepository<Payment, String> {
    
    /**
     * Find payment by payment ID
     */
    Optional<Payment> findByPaymentId(String paymentId);
    
    /**
     * Find payment by transaction ID
     */
    Optional<Payment> findByTransactionId(String transactionId);
    
    /**
     * Find payment by booking ID (MongoDB uses String IDs)
     */
    Optional<Payment> findByBookingId(String bookingId);
    
    /**
     * Find payments by status
     */
    List<Payment> findByPaymentStatus(Payment.PaymentStatus paymentStatus);
    
    /**
     * Find payments by method
     */
    List<Payment> findByPaymentMethod(Payment.PaymentMethod paymentMethod);
    
    
    /**
     * Find payments by date range - using method query
     */
    List<Payment> findByPaymentDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    /**
     * Find payments for a user by booking user ID
     */
    @Query(value = "{ 'bookingId': { $in: ?0 } }", sort = "{ 'createdAt': -1 }")
    List<Payment> findPaymentsByBookingIds(List<String> bookingIds);
    
    /**
     * Find recent payments (last 30 days)
     */
    @Query(value = "{ 'createdAt': { $gte: ?0 } }", sort = "{ 'createdAt': -1 }")
    List<Payment> findRecentPayments(LocalDateTime thirtyDaysAgo);
    
    /**
     * Check if payment exists for booking ID
     */
    boolean existsByBookingId(String bookingId);
    
    /**
     * Find all payments ordered by creation date (most recent first)
     */
    List<Payment> findAllByOrderByCreatedAtDesc();
    
    // Note: For aggregation operations like SUM, COUNT, GROUP BY
    // We'll implement these using MongoDB aggregation pipeline in service layer
}
