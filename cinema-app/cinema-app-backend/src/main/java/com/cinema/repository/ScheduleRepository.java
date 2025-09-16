package com.cinema.repository;

import com.cinema.entity.Schedule;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScheduleRepository extends MongoRepository<Schedule, String> {
    
    /**
     * Find schedules by movie ID (MongoDB uses String IDs)
     */
    List<Schedule> findByMovieId(String movieId);
    
    /**
     * Find schedules by date
     */
    List<Schedule> findByDate(String date);
    
    /**
     * Find schedules by date and movie ID
     */
    List<Schedule> findByDateAndMovieId(String date, String movieId);
    
    /**
     * Find schedules by hall
     */
    List<Schedule> findByHall(String hall);
    
    /**
     * Find schedules by showtime
     */
    List<Schedule> findByShowtime(String showtime);
    
    /**
     * Find schedules by date and hall
     */
    List<Schedule> findByDateAndHall(String date, String hall);
    
    /**
     * Find available schedules (with available seats > 0)
     */
    List<Schedule> findByAvailableSeatsGreaterThan(int minSeats);
    
    /**
     * Find schedules by movie and date ordered by showtime
     */
    List<Schedule> findByMovieIdAndDateOrderByShowtime(String movieId, String date);
    
    // Note: For DISTINCT queries in MongoDB, we'll use aggregation pipelines in service layer
    // These methods will return all schedules and we'll extract unique values in service
    
    /**
     * Check for conflicting schedules (same hall, date, showtime) - using method query
     */
    boolean existsByHallAndDateAndShowtime(String hall, String date, String showtime);
    
    /**
     * Find schedules by date range - using method query
     */
    List<Schedule> findByDateBetweenOrderByDateAscShowtimeAsc(String startDate, String endDate);
    
    /**
     * Find upcoming schedules for a movie
     */
    List<Schedule> findByMovieIdAndDateGreaterThanEqualOrderByDateAscShowtimeAsc(String movieId, String currentDate);
    
    /**
     * Find schedules with available seats for a specific date
     */
    List<Schedule> findByDateAndAvailableSeatsGreaterThanOrderByShowtime(String date, int minSeats);
}
