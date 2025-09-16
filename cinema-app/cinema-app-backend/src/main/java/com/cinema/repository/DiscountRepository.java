package com.cinema.repository;

import com.cinema.entity.Discount;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface DiscountRepository extends MongoRepository<Discount, String> {
    
    /**
     * Find discount by discount code
     */
    Optional<Discount> findByDiscountCode(String discountCode);
    
    /**
     * Find active discounts
     */
    List<Discount> findByIsActiveTrue();
    
    /**
     * Find inactive discounts
     */
    List<Discount> findByIsActiveFalse();
    
    /**
     * Find discounts by type
     */
    List<Discount> findByDiscountType(Discount.DiscountType discountType);
    
    /**
     * Find valid discounts (active and within date range)
     */
    @Query("{ 'isActive': true, 'validFrom': { $lte: ?0 }, 'validUntil': { $gte: ?0 } }")
    List<Discount> findValidDiscounts(LocalDateTime now);
    
    /**
     * Find available discounts (valid and not exceeded usage limit) - simplified for MongoDB
     */
    @Query("{ 'isActive': true, 'validFrom': { $lte: ?0 }, 'validUntil': { $gte: ?0 } }")
    List<Discount> findAvailableDiscounts(LocalDateTime now);
    
    /**
     * Find discount by code if it's valid and available
     */
    @Query("{ 'discountCode': ?0, 'isActive': true, 'validFrom': { $lte: ?1 }, 'validUntil': { $gte: ?1 } }")
    Optional<Discount> findValidDiscountByCode(String code, LocalDateTime now);
    
    /**
     * Find expired discounts
     */
    @Query("{ 'validUntil': { $lt: ?0 } }")
    List<Discount> findExpiredDiscounts(LocalDateTime now);
    
    /**
     * Find discounts expiring soon (within date range)
     */
    @Query("{ 'validUntil': { $gt: ?0, $lte: ?1 }, 'isActive': true }")
    List<Discount> findDiscountsExpiringSoon(LocalDateTime now, LocalDateTime sevenDaysFromNow);
    
    /**
     * Check if discount code already exists
     */
    boolean existsByDiscountCode(String discountCode);
    
    // Note: Complex aggregation queries like usage statistics will be implemented
    // in the service layer using MongoDB aggregation pipeline
}
