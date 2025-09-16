// src/main/java/com/cinema/dto/ResponseDTO.java
package com.cinema.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Standardized response DTO for all API endpoints
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponseDTO<T> {
    
    private boolean success;
    private String message;
    private T data;
    private LocalDateTime timestamp;
    
    /**
     * Create success response with data
     */
    public static <T> ResponseDTO<T> success(T data, String message) {
        return new ResponseDTO<>(true, message, data, LocalDateTime.now());
    }
    
    /**
     * Create success response without data
     */
    public static <T> ResponseDTO<T> success(String message) {
        return new ResponseDTO<>(true, message, null, LocalDateTime.now());
    }
    
    /**
     * Create error response
     */
    public static <T> ResponseDTO<T> error(String message) {
        return new ResponseDTO<>(false, message, null, LocalDateTime.now());
    }
    
    /**
     * Create error response with data
     */
    public static <T> ResponseDTO<T> error(String message, T data) {
        return new ResponseDTO<>(false, message, data, LocalDateTime.now());
    }
}
