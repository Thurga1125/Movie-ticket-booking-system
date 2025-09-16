package com.cinema.controller;

import com.cinema.entity.Schedule;
import com.cinema.repository.ScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/schedules")
@CrossOrigin(origins = "http://localhost:3000")
public class ScheduleController {

    @Autowired
    private ScheduleRepository scheduleRepository;

    @GetMapping
    public List<Schedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Schedule> getScheduleById(@PathVariable String id) {
        Optional<Schedule> schedule = scheduleRepository.findById(id);
        return schedule.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/movie/{movieId}")
    public List<Schedule> getSchedulesByMovieId(@PathVariable String movieId) {
        return scheduleRepository.findByMovieId(movieId);
    }

    @PostMapping
    public Schedule createSchedule(@RequestBody Schedule schedule) {
        return scheduleRepository.save(schedule);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Schedule> updateSchedule(@PathVariable String id, @RequestBody Schedule scheduleDetails) {
        Optional<Schedule> scheduleOptional = scheduleRepository.findById(id);
        
        if (scheduleOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Schedule schedule = scheduleOptional.get();
        schedule.setMovieId(scheduleDetails.getMovieId());
        schedule.setDate(scheduleDetails.getDate());
        schedule.setShowtime(scheduleDetails.getShowtime());
        schedule.setHall(scheduleDetails.getHall());
        schedule.setPrice(scheduleDetails.getPrice());
        schedule.setTotalSeats(scheduleDetails.getTotalSeats());
        schedule.setAvailableSeats(scheduleDetails.getAvailableSeats());
        
        return ResponseEntity.ok(scheduleRepository.save(schedule));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSchedule(@PathVariable String id) {
        if (!scheduleRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        
        scheduleRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
