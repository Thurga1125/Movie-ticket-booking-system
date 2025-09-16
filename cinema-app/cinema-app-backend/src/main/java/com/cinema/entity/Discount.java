package com.cinema.entity;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;

@Document(collection = "discounts")
public class Discount {
    
    @Id
    private String id;
    
    @NotBlank(message = "Discount code is required")
    @Indexed(unique = true)
    @Field("discount_code")
    private String discountCode;
    
    @NotBlank(message = "Description is required")
    private String description;
    
    @NotNull(message = "Discount type is required")
    @Field("discount_type")
    private DiscountType discountType;
    
    @NotNull(message = "Discount value is required")
    @Min(value = 0, message = "Discount value must be non-negative")
    @Max(value = 100, message = "Percentage discount cannot exceed 100%")
    @Field("discount_value")
    private Double discountValue;
    
    @Field("min_amount")
    private Double minAmount; // Minimum booking amount to apply discount
    
    @Field("max_discount")
    private Double maxDiscount; // Maximum discount amount for percentage discounts
    
    @Field("usage_limit")
    private Integer usageLimit; // Maximum number of times this discount can be used
    
    @Field("used_count")
    private Integer usedCount = 0; // Number of times this discount has been used
    
    @Field("valid_from")
    private LocalDateTime validFrom;
    
    @Field("valid_until")
    private LocalDateTime validUntil;
    
    @Field("is_active")
    @Indexed
    private Boolean isActive = true;
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    @Field("password")
    private String password; // Password required to unlock the discount code
    
    public enum DiscountType {
        PERCENTAGE, FIXED_AMOUNT
    }
    
    // Constructors
    public Discount() {
        this.createdAt = LocalDateTime.now();
    }
    
    public Discount(String discountCode, String description, DiscountType discountType, 
                   Double discountValue, LocalDateTime validFrom, LocalDateTime validUntil) {
        this();
        this.discountCode = discountCode;
        this.description = description;
        this.discountType = discountType;
        this.discountValue = discountValue;
        this.validFrom = validFrom;
        this.validUntil = validUntil;
    }
    
    // Helper methods
    public boolean isValid() {
        LocalDateTime now = LocalDateTime.now();
        return isActive && 
               now.isAfter(validFrom) && 
               now.isBefore(validUntil) &&
               (usageLimit == null || usedCount < usageLimit);
    }
    
    public Double calculateDiscountAmount(Double totalAmount) {
        if (!isValid() || (minAmount != null && totalAmount < minAmount)) {
            return 0.0;
        }
        
        Double discountAmount;
        if (discountType == DiscountType.PERCENTAGE) {
            discountAmount = (totalAmount * discountValue) / 100;
            if (maxDiscount != null && discountAmount > maxDiscount) {
                discountAmount = maxDiscount;
            }
        } else {
            discountAmount = discountValue;
        }
        
        return Math.min(discountAmount, totalAmount);
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getDiscountCode() {
        return discountCode;
    }
    
    public void setDiscountCode(String discountCode) {
        this.discountCode = discountCode;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public DiscountType getDiscountType() {
        return discountType;
    }
    
    public void setDiscountType(DiscountType discountType) {
        this.discountType = discountType;
    }
    
    public Double getDiscountValue() {
        return discountValue;
    }
    
    public void setDiscountValue(Double discountValue) {
        this.discountValue = discountValue;
    }
    
    public Double getMinAmount() {
        return minAmount;
    }
    
    public void setMinAmount(Double minAmount) {
        this.minAmount = minAmount;
    }
    
    public Double getMaxDiscount() {
        return maxDiscount;
    }
    
    public void setMaxDiscount(Double maxDiscount) {
        this.maxDiscount = maxDiscount;
    }
    
    public Integer getUsageLimit() {
        return usageLimit;
    }
    
    public void setUsageLimit(Integer usageLimit) {
        this.usageLimit = usageLimit;
    }
    
    public Integer getUsedCount() {
        return usedCount;
    }
    
    public void setUsedCount(Integer usedCount) {
        this.usedCount = usedCount;
    }
    
    public LocalDateTime getValidFrom() {
        return validFrom;
    }
    
    public void setValidFrom(LocalDateTime validFrom) {
        this.validFrom = validFrom;
    }
    
    public LocalDateTime getValidUntil() {
        return validUntil;
    }
    
    public void setValidUntil(LocalDateTime validUntil) {
        this.validUntil = validUntil;
    }
    
    public Boolean getIsActive() {
        return isActive;
    }
    
    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
}
