//It handles user registration, login, and token verification for both regular users and administrators.
//It's part of a Spring Boot REST API that manages authentication and authorization.
package com.cinema.controller;

//Declares the package where this class belongs
import com.cinema.dto.AuthResponse;
import com.cinema.dto.LoginRequest;
import com.cinema.dto.SignupRequest;
import com.cinema.entity.Admin;
import com.cinema.entity.User;
import com.cinema.repository.AdminRepository;
import com.cinema.repository.UserRepository;
import com.cinema.security.JwtTokenUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    /**
     * User Registration Endpoint
     * POST /api/auth/register
     */
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registerUser(@Valid @RequestBody SignupRequest signupRequest) {
        System.out.println("Registration attempt for email: " + signupRequest.getEmail());
        
        try {
            // Check if passwords match
            if (!signupRequest.isPasswordsMatch()) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Passwords do not match"));
            }
            
            // Check if user already exists
            if (userRepository.existsByEmail(signupRequest.getEmail())) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("User with this email already exists"));
            }
            
            // Create new user (map single name into firstName)
            User user = new User();
            user.setFirstName(signupRequest.getName());
            user.setLastName("");
            user.setEmail(signupRequest.getEmail().toLowerCase());
            user.setPassword(passwordEncoder.encode(signupRequest.getPassword()));
            user.setContactNo(signupRequest.getContactNo());
            user.setRole(User.Role.USER);
            
            // Save user
            User savedUser = userRepository.save(user);
            
            System.out.println("User registered successfully: " + savedUser.getEmail());
            
            return ResponseEntity.ok(AuthResponse.success("User registered successfully"));
            
        } catch (Exception e) {
            System.err.println("Error during registration: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body(AuthResponse.error("Registration failed. Please try again."));
        }
    }

    /**
     * User Login Endpoint  
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> loginUser(@RequestBody LoginRequest loginRequest) {
        System.out.println("Login attempt for email: " + loginRequest.getEmail());
        
        try {
            // Find user by email (convert to lowercase for consistency)
            Optional<User> userOptional = userRepository.findByEmail(loginRequest.getEmail().toLowerCase());
            
            if (userOptional.isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid email or password"));
            }
            
            User user = userOptional.get();
            
            // Check password
            if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid email or password"));
            }
            
            // Generate JWT token
            String token = jwtTokenUtil.generateUserToken(
                user.getId(),
                user.getEmail(),
                user.getFirstName(),
                user.getLastName(),
                user.getRole().toString()
            );
            
            // Create user info
            AuthResponse.UserInfo userInfo = new AuthResponse.UserInfo(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getContactNo(),
                user.getRole().toString()
            );
            
            System.out.println("User login successful: " + user.getEmail());
            
            return ResponseEntity.ok(
                AuthResponse.success("Login successful", token, userInfo)
            );
            
        } catch (Exception e) {
            System.err.println("Error during login: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body(AuthResponse.error("Login failed. Please try again."));
        }
    }

    /**
     * Admin Login Endpoint
     * POST /api/auth/admin/login
     */
    @PostMapping("/admin/login")
    public ResponseEntity<AuthResponse> loginAdmin(@RequestBody LoginRequest loginRequest) {
        System.out.println("Admin login attempt for username: " + loginRequest.getUsername());
        
        try {
            // Find admin by username
            Optional<Admin> adminOptional = adminRepository.findByUsername(loginRequest.getUsername());
            
            if (adminOptional.isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid credentials"));
            }
            
            Admin admin = adminOptional.get();
            
            // Check password (support encoded and plain text for dev convenience)
            boolean passwordOk = false;
            try {
                passwordOk = passwordEncoder.matches(loginRequest.getPassword(), admin.getPassword());
            } catch (Exception ignored) {
                // fallthrough to plain check
            }
            if (!passwordOk) {
                passwordOk = admin.getPassword() != null && admin.getPassword().equals(loginRequest.getPassword());
            }
            if (!passwordOk) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid credentials"));
            }
            
            // Check NIC number if provided
            if (loginRequest.getNicNumber() != null && 
                !admin.getNicNumber().equals(loginRequest.getNicNumber())) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid credentials"));
            }
            
            // Generate JWT token for admin
            String token = jwtTokenUtil.generateAdminToken(
                admin.getId(),
                admin.getUsername(),
                "ADMIN"
            );
            
            // Create admin user info
            AuthResponse.UserInfo adminInfo = new AuthResponse.UserInfo(
                admin.getId(),
                admin.getUsername(),
                "",  // lastName empty for admin
                admin.getUsername() + "@admin.cinema.com", // fake email for admin
                "",  // contactNo empty for admin
                "ADMIN"
            );
            
            System.out.println("Admin login successful: " + admin.getUsername());
            
            return ResponseEntity.ok(
                AuthResponse.success("Admin login successful", token, adminInfo)
            );
            
        } catch (Exception e) {
            System.err.println("Error during admin login: " + e.getMessage());
            return ResponseEntity.internalServerError()
                .body(AuthResponse.error("Admin login failed. Please try again."));
        }
    }

    /**
     * Verify Token Endpoint
     * GET /api/auth/me
     */
    @GetMapping("/me")
    public ResponseEntity<AuthResponse> verifyToken(@RequestHeader("Authorization") String authHeader) {
        try {
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid authorization header"));
            }
            
            String token = authHeader.substring(7);
            String username = jwtTokenUtil.getUsernameFromToken(token);
            String userType = jwtTokenUtil.getUserTypeFromToken(token);
            
            if ("USER".equals(userType)) {
                // Find user by email
                Optional<User> userOptional = userRepository.findByEmail(username);
                if (userOptional.isEmpty()) {
                    return ResponseEntity.badRequest()
                        .body(AuthResponse.error("User not found"));
                }
                
                User user = userOptional.get();
                AuthResponse.UserInfo userInfo = new AuthResponse.UserInfo(
                    user.getId(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getEmail(),
                    user.getContactNo(),
                    user.getRole().toString()
                );
                
                return ResponseEntity.ok(
                    AuthResponse.success("Token valid", token, userInfo)
                );
                
            } else if ("ADMIN".equals(userType)) {
                // Find admin by username
                Optional<Admin> adminOptional = adminRepository.findByUsername(username);
                if (adminOptional.isEmpty()) {
                    return ResponseEntity.badRequest()
                        .body(AuthResponse.error("Admin not found"));
                }
                
                Admin admin = adminOptional.get();
                AuthResponse.UserInfo adminInfo = new AuthResponse.UserInfo(
                    admin.getId(),
                    admin.getUsername(),
                    "",
                    admin.getUsername() + "@admin.cinema.com",
                    "",
                    "ADMIN"
                );
                
                return ResponseEntity.ok(
                    AuthResponse.success("Token valid", token, adminInfo)
                );
            }
            
            return ResponseEntity.badRequest()
                .body(AuthResponse.error("Invalid token type"));
            
        } catch (Exception e) {
            System.err.println("Error during token verification: " + e.getMessage());
            return ResponseEntity.badRequest()
                .body(AuthResponse.error("Invalid token"));
        }
    }
    
    /**
     * Admin Token Verification Endpoint
     * GET /api/auth/admin/me
     */
    @GetMapping("/admin/me")
    public ResponseEntity<AuthResponse> verifyAdminToken(@RequestHeader("Authorization") String authHeader) {
        try {
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid authorization header"));
            }
            
            String token = authHeader.substring(7);
            String username = jwtTokenUtil.getUsernameFromToken(token);
            String userType = jwtTokenUtil.getUserTypeFromToken(token);
            
            if (!"ADMIN".equals(userType)) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Invalid admin token"));
            }
            
            // Find admin by username
            Optional<Admin> adminOptional = adminRepository.findByUsername(username);
            if (adminOptional.isEmpty()) {
                return ResponseEntity.badRequest()
                    .body(AuthResponse.error("Admin not found"));
            }
            
            Admin admin = adminOptional.get();
            AuthResponse.UserInfo adminInfo = new AuthResponse.UserInfo(
                admin.getId(),
                admin.getUsername(),
                "",
                admin.getUsername() + "@admin.cinema.com",
                "",
                "ADMIN"
            );
            
            return ResponseEntity.ok(
                AuthResponse.success("Admin token valid", token, adminInfo)
            );
            
        } catch (Exception e) {
            System.err.println("Error during admin token verification: " + e.getMessage());
            return ResponseEntity.badRequest()
                .body(AuthResponse.error("Invalid admin token"));
        }
    }
}
