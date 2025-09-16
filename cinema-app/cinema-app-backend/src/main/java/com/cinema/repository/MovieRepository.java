package com.cinema.repository;

import com.cinema.entity.Movie;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends MongoRepository<Movie, String> {
    
    /**
     * Find movies by status
     */
    List<Movie> findByStatus(Movie.Status status);
    
    /**
     * Find movies by title (case-insensitive)
     */
    @Query("{ 'title' : { $regex: ?0, $options: 'i' } }")
    List<Movie> findByTitleContainingIgnoreCase(String title);
    
    /**
     * Find movies by genre
     */
    List<Movie> findByGenre(String genre);
    
    /**
     * Find movies by director (case-insensitive)
     */
    @Query("{ 'director' : { $regex: ?0, $options: 'i' } }")
    List<Movie> findByDirectorContainingIgnoreCase(String director);
    
    /**
     * Find movies by rating
     */
    List<Movie> findByRating(String rating);
    
    /**
     * Find movies by year
     */
    List<Movie> findByYear(String year);
    
    /**
     * Find movies by minimum star rating
     */
    @Query(value = "{ 'stars' : { $gte: ?0 } }", sort = "{ 'stars' : -1 }")
    List<Movie> findByStarsGreaterThanEqual(Double minStars);
    
    /**
     * Find top rated movies
     */
    @Query(value = "{}", sort = "{ 'stars' : -1 }")
    List<Movie> findTopRatedMovies();
    
    /**
     * Find recently added movies
     */
    @Query(value = "{}", sort = "{ 'created_at' : -1 }")
    List<Movie> findRecentlyAdded();
    
    /**
     * Find movies by genre and status
     */
    List<Movie> findByGenreAndStatus(String genre, Movie.Status status);
    
    /**
     * Search movies by multiple criteria - using method queries instead of @Query for flexibility
     */
    // This method will be implemented using method queries or custom implementation
    // For complex searches, Spring Data MongoDB method queries work better
    List<Movie> findByTitleContainingIgnoreCaseAndGenreAndYearAndStatus(String title, String genre, String year, Movie.Status status);
    
    /**
     * Get all unique genres - using aggregation pipeline
     */
    @Query(value = "{ }", fields = "{ 'genre': 1, '_id': 0 }")
    List<Movie> findAllGenresRaw();
    
    /**
     * Get all unique years - using aggregation pipeline
     */
    @Query(value = "{ }", fields = "{ 'year': 1, '_id': 0 }")
    List<Movie> findAllYearsRaw();
    
    /**
     * Count movies by status
     */
    long countByStatus(Movie.Status status);
    
    /**
     * Get all unique genres - simplified method for controller
     */
    @Query(value = "{}", fields = "{ 'genre': 1, '_id': 0 }")
    List<Movie> findAllGenres();
    
    
    /**
     * Alternative search method for complex queries
     */
    @Query("{ $or: [ { 'title': { $regex: ?0, $options: 'i' } }, { 'description': { $regex: ?0, $options: 'i' } } ] }")
    List<Movie> searchMovies(String searchTerm, String genre, String language, Movie.Status status);
}
