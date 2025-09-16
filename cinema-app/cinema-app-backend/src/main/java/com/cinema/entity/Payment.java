package com.cinema.entity;

import jakarta.validation.constraints.NotNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;

@Document(collection = "payments")
public class Payment {
    
    @Id
    private String id;
    
    @NotNull(message = "Booking ID is required")
    @Field("booking_id")
    @Indexed
    private String bookingId;
    
    @NotNull(message = "Amount is required")
    private Double amount;
    
    @Field("payment_method")
    private PaymentMethod paymentMethod = PaymentMethod.CREDIT_CARD;
    
    @Field("payment_status")
    @Indexed
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;
    
    @Field("payment_id")
    @Indexed(unique = true)
    private String paymentId;
    
    @Field("transaction_id")
    @Indexed
    private String transactionId;
    
    @Field("payment_date")
    private LocalDateTime paymentDate;
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    public enum PaymentMethod {
        CREDIT_CARD, DEBIT_CARD, UPI, NET_BANKING, WALLET
    }
    
    public enum PaymentStatus {
        PENDING, COMPLETED, FAILED, REFUNDED
    }
    
    // Constructors
    public Payment() {
        this.createdAt = LocalDateTime.now();
        generatePaymentId();
    }
    
    public Payment(String bookingId, Double amount, PaymentMethod paymentMethod) {
        this();
        this.bookingId = bookingId;
        this.amount = amount;
        this.paymentMethod = paymentMethod;
    }
    
    // Method to generate unique payment ID
    private void generatePaymentId() {
        if (this.paymentId == null) {
            LocalDateTime now = LocalDateTime.now();
            String year = String.valueOf(now.getYear());
            String month = String.format("%02d", now.getMonthValue());
            String day = String.format("%02d", now.getDayOfMonth());
            int random = (int) (10000 + Math.random() * 90000); // 5-digit random number
            
            this.paymentId = String.format("PAY-%s%s%s-%d", year, month, day, random);
        }
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getBookingId() {
        return bookingId;
    }
    
    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }
    
    public Double getAmount() {
        return amount;
    }
    
    public void setAmount(Double amount) {
        this.amount = amount;
    }
    
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }
    
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
    
    public PaymentStatus getPaymentStatus() {
        return paymentStatus;
    }
    
    public void setPaymentStatus(PaymentStatus paymentStatus) {
        this.paymentStatus = paymentStatus;
        if (paymentStatus == PaymentStatus.COMPLETED && this.paymentDate == null) {
            this.paymentDate = LocalDateTime.now();
        }
    }
    
    public String getPaymentId() {
        return paymentId;
    }
    
    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }
    
    public String getTransactionId() {
        return transactionId;
    }
    
    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
    
    public LocalDateTime getPaymentDate() {
        return paymentDate;
    }
    
    public void setPaymentDate(LocalDateTime paymentDate) {
        this.paymentDate = paymentDate;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
