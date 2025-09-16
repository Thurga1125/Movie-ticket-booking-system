package com.cinema.repository;

import com.cinema.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    
    /**
     * Find user by email address
     */
    Optional<User> findByEmail(String email);
    
    /**
     * Check if email already exists
     */
    boolean existsByEmail(String email);
    
    /**
     * Find users by role
     */
    List<User> findByRole(User.Role role);
    
    /**
     * Find users by first name and last name (case-insensitive)
     */
    @Query("{ $or: [ { 'firstName': { $regex: ?0, $options: 'i' } }, { 'lastName': { $regex: ?1, $options: 'i' } } ] }")
    List<User> findByFirstNameOrLastNameContaining(String firstName, String lastName);
    
    /**
     * Find users by contact number
     */
    Optional<User> findByContactNo(String contactNo);
    
    /**
     * Get all admin users
     */
    @Query("{ 'role': 'ADMIN' }")
    List<User> findAllAdmins();
    
    /**
     * Get all regular users (non-admin)
     */
    @Query("{ 'role': 'USER' }")
    List<User> findAllUsers();
    
    /**
     * Count users by role
     */
    long countByRole(User.Role role);
}
