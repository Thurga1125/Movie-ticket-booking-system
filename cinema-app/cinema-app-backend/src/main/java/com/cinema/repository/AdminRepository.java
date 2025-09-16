package com.cinema.repository;

import com.cinema.entity.Admin;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminRepository extends MongoRepository<Admin, String> {
    
    /**
     * Find admin by username
     */
    Optional<Admin> findByUsername(String username);
    
    /**
     * Check if admin exists by username
     */
    boolean existsByUsername(String username);
    
    /**
     * Find admin by username and NIC number (for login verification)
     */
    Optional<Admin> findByUsernameAndNicNumber(String username, String nicNumber);
}
