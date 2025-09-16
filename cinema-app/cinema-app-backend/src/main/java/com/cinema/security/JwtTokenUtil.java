package com.cinema.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JwtTokenUtil {
    
    @Value("${app.jwt.secret}")
    private String secret;
    
    @Value("${app.jwt.expiration}")
    private Long expiration;
    
    // Generate token for user
    public String generateUserToken(String userId, String email, String firstName, String lastName, String role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", userId);
        claims.put("email", email);
        claims.put("firstName", firstName);
        claims.put("lastName", lastName);
        claims.put("role", role);
        claims.put("type", "USER");
        
        return createToken(claims, email);
    }
    
    // Generate token for admin
    public String generateAdminToken(String adminId, String username, String role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("adminId", adminId);
        claims.put("username", username);
        claims.put("role", role);
        claims.put("type", "ADMIN");
        
        return createToken(claims, username);
    }
    
    // Create token with claims
    private String createToken(Map<String, Object> claims, String subject) {
        // Ensure secret is at least 32 characters for HS512
        String secretKey = secret.length() < 32 ? 
            secret + "PaddingToMake32CharsLongForHS512Algorithm" : secret;
        SecretKey key = Keys.hmacShaKeyFor(secretKey.getBytes());
        
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }
    
    // Validate token
    public Boolean validateToken(String token, String username) {
        try {
            final String tokenUsername = getUsernameFromToken(token);
            return (tokenUsername.equals(username) && !isTokenExpired(token));
        } catch (Exception e) {
            return false;
        }
    }
    
    // Get username from token
    public String getUsernameFromToken(String token) {
        return getClaimFromToken(token, Claims::getSubject);
    }
    
    // Get expiration date from token
    public Date getExpirationDateFromToken(String token) {
        return getClaimFromToken(token, Claims::getExpiration);
    }
    
    // Get claim from token
    public <T> T getClaimFromToken(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = getAllClaimsFromToken(token);
        return claimsResolver.apply(claims);
    }
    
    // Get all claims from token
    private Claims getAllClaimsFromToken(String token) {
        // Ensure secret is at least 32 characters for HS512
        String secretKey = secret.length() < 32 ? 
            secret + "PaddingToMake32CharsLongForHS512Algorithm" : secret;
        SecretKey key = Keys.hmacShaKeyFor(secretKey.getBytes());
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
    
    // Check if token is expired
    private Boolean isTokenExpired(String token) {
        final Date expiration = getExpirationDateFromToken(token);
        return expiration.before(new Date());
    }
    
    // Extract user ID from token
    public String getUserIdFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return claims.get("userId", String.class);
    }
    
    // Extract admin ID from token  
    public String getAdminIdFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return claims.get("adminId", String.class);
    }
    
    // Extract user type from token
    public String getUserTypeFromToken(String token) {
        Claims claims = getAllClaimsFromToken(token);
        return claims.get("type", String.class);
    }
}

// Function interface for Java 8 compatibility
@FunctionalInterface
interface Function<T, R> {
    R apply(T t);
}
