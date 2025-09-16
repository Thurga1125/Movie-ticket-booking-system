package com.cinema.controller;

import com.cinema.entity.Discount;
import com.cinema.repository.DiscountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/discounts")
@CrossOrigin(origins = "http://localhost:3000")
public class DiscountController {

    @Autowired
    private DiscountRepository discountRepository;

    @GetMapping
    public List<Discount> getAllDiscounts() {
        return discountRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Discount> getDiscountById(@PathVariable String id) {
        Optional<Discount> discount = discountRepository.findById(id);
        return discount.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/active")
    public List<Discount> getActiveDiscounts() {
        return discountRepository.findByIsActiveTrue();
    }

    @GetMapping("/code/{code}")
    public ResponseEntity<Discount> getDiscountByCode(@PathVariable String code) {
        Optional<Discount> discount = discountRepository.findByDiscountCode(code.toUpperCase());
        return discount.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Discount createDiscount(@RequestBody Discount discount) {
        // Ensure discount code is uppercase
        discount.setDiscountCode(discount.getDiscountCode().toUpperCase());
        return discountRepository.save(discount);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Discount> updateDiscount(@PathVariable String id, @RequestBody Discount discountDetails) {
        Optional<Discount> discountOptional = discountRepository.findById(id);
        
        if (discountOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Discount discount = discountOptional.get();
        discount.setDiscountCode(discountDetails.getDiscountCode().toUpperCase());
        discount.setDescription(discountDetails.getDescription());
        discount.setDiscountType(discountDetails.getDiscountType());
        discount.setDiscountValue(discountDetails.getDiscountValue());
        discount.setMinAmount(discountDetails.getMinAmount());
        discount.setMaxDiscount(discountDetails.getMaxDiscount());
        discount.setValidFrom(discountDetails.getValidFrom());
        discount.setValidUntil(discountDetails.getValidUntil());
        discount.setUsageLimit(discountDetails.getUsageLimit());
        discount.setIsActive(discountDetails.getIsActive());
        
        return ResponseEntity.ok(discountRepository.save(discount));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDiscount(@PathVariable String id) {
        if (!discountRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        discountRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/verify-password")
    public ResponseEntity<?> verifyDiscountPassword(@RequestBody VerifyPasswordRequest request) {
        Optional<Discount> discountOpt = discountRepository.findById(request.getDiscountId());
        
        if (discountOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Discount not found");
        }
        
        Discount discount = discountOpt.get();
        
        // Check if discount is active
        if (!discount.getIsActive()) {
            return ResponseEntity.badRequest().body("Discount is inactive");
        }
        
        // Verify password
        if (discount.getPassword() == null || !discount.getPassword().equals(request.getPassword())) {
            return ResponseEntity.badRequest().body("Incorrect password");
        }
        
        // Check if discount is still valid (date and usage limits)
        if (!discount.isValid()) {
            return ResponseEntity.badRequest().body("Discount has expired or reached usage limit");
        }
        
        // Return discount code and details
        DiscountCodeResponse response = new DiscountCodeResponse();
        response.setDiscountCode(discount.getDiscountCode());
        response.setDescription(discount.getDescription());
        response.setDiscountType(discount.getDiscountType().toString());
        response.setDiscountValue(discount.getDiscountValue());
        
        return ResponseEntity.ok(response);
    }
    
    @PostMapping("/apply")
    public ResponseEntity<?> applyDiscount(@RequestBody ApplyDiscountRequest request) {
        // Find all discounts with this code
        List<Discount> discounts = discountRepository.findAll().stream()
            .filter(d -> d.getDiscountCode().equalsIgnoreCase(request.getCode().trim()))
            .filter(d -> d.getIsActive())
            .filter(d -> d.isValid())
            .toList();
        
        if (discounts.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid discount code");
        }
        
        // Return the first valid discount
        Discount discount = discounts.get(0);
        
        return ResponseEntity.ok(discount);
    }
    
    // Inner class for apply discount request
    public static class ApplyDiscountRequest {
        private String code;
        
        public String getCode() {
            return code;
        }
        
        public void setCode(String code) {
            this.code = code;
        }
    }
    
    // Inner class for verify password request
    public static class VerifyPasswordRequest {
        private String discountId;
        private String password;
        
        public String getDiscountId() {
            return discountId;
        }
        
        public void setDiscountId(String discountId) {
            this.discountId = discountId;
        }
        
        public String getPassword() {
            return password;
        }
        
        public void setPassword(String password) {
            this.password = password;
        }
    }
    
    // Inner class for discount code response
    public static class DiscountCodeResponse {
        private String discountCode;
        private String description;
        private String discountType;
        private Double discountValue;
        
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
        
        public String getDiscountType() {
            return discountType;
        }
        
        public void setDiscountType(String discountType) {
            this.discountType = discountType;
        }
        
        public Double getDiscountValue() {
            return discountValue;
        }
        
        public void setDiscountValue(Double discountValue) {
            this.discountValue = discountValue;
        }
    }
}
