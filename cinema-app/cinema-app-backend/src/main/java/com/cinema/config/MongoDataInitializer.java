package com.cinema.config;

import com.cinema.entity.Admin;
import com.cinema.entity.Movie;
import com.cinema.entity.Schedule;
import com.cinema.entity.Discount;
import com.cinema.repository.AdminRepository;
import com.cinema.repository.MovieRepository;
import com.cinema.repository.ScheduleRepository;
import com.cinema.repository.DiscountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Component
public class MongoDataInitializer implements CommandLineRunner {

    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private MovieRepository movieRepository;
    
    @Autowired
    private ScheduleRepository scheduleRepository;
    
    @Autowired
    private DiscountRepository discountRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        createDefaultAdmin();
        createDefaultMovies();
        createDefaultSchedules();
        createDefaultDiscounts();
    }
    
    private void createDefaultAdmin() {
        // Create default admin as specified in requirements
        String adminUsername = "Admin1";
        String adminPassword = "123";
        String adminNic = "123456789V";
        
        // Check if admin already exists
        if (adminRepository.findByUsername(adminUsername).isEmpty()) {
            Admin admin = new Admin();
            admin.setUsername(adminUsername);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setNicNumber(adminNic);
            
            adminRepository.save(admin);
            
            System.out.println("Default admin created for MongoDB:");
            System.out.println("Username: " + adminUsername);
            System.out.println("Password: " + adminPassword);
            System.out.println("NIC: " + adminNic);
        } else {
            System.out.println("Default admin already exists: " + adminUsername);
        }
    }
    
    private void createDefaultMovies() {
        // Only create movies if none exist
        if (movieRepository.count() == 0) {
            System.out.println("Creating default movies in MongoDB...");
            
            // Movie 1: Avatar: The Way of Water
            Movie avatar = new Movie();
            avatar.setTitle("Avatar: The Way of Water");
            avatar.setImage("/images/Avatar3.jpeg");
            avatar.setBanner("/images/Avatar3.jpeg");
            avatar.setDirector("James Cameron");
            avatar.setDescription("Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Navi race to protect their home.");
            avatar.setReleaseDate("2022-12-16");
            avatar.setPlatform("IMAX");
            avatar.setGenre("Action");
            avatar.setRating("PG-13");
            avatar.setStars(4.5);
            avatar.setDuration("3h 12min");
            avatar.setYear("2022");
            avatar.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> avatarCast = Arrays.asList(
                new Movie.Starring("Sam Worthington", "/images/sam-worthington.jpeg"),
                new Movie.Starring("Zoe Saldana", "/images/zoe-saldana.jpeg"),
                new Movie.Starring("Sigourney Weaver", "/images/sigourney-weaver.jpeg")
            );
            avatar.setStarring(avatarCast);
            
            // Movie 2: Freaky
            Movie freaky = new Movie();
            freaky.setTitle("Freaky");
            freaky.setImage("/images/Freaky.jpeg");
            freaky.setBanner("/images/Freaky.jpeg");
            freaky.setDirector("Christopher Landon");
            freaky.setDescription("A teenage girl switches bodies with a relentless serial killer.");
            freaky.setReleaseDate("2020-11-13");
            freaky.setPlatform("Standard");
            freaky.setGenre("Horror");
            freaky.setRating("R");
            freaky.setStars(4.0);
            freaky.setDuration("1h 42min");
            freaky.setYear("2020");
            freaky.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> freakyCast = Arrays.asList(
                new Movie.Starring("Kathryn Newton", "/images/kathryn-newton.jpeg"),
                new Movie.Starring("Vince Vaughn", "/images/vince-vaughn.jpeg")
            );
            freaky.setStarring(freakyCast);
            
            // Movie 3: The Kings Man
            Movie kingsMan = new Movie();
            kingsMan.setTitle("The Kings Man");
            kingsMan.setImage("/images/Havoc.jpeg");
            kingsMan.setBanner("/images/Havoc.jpeg");
            kingsMan.setDirector("Matthew Vaughn");
            kingsMan.setDescription("In the early years of the 20th century, the Kingsman agency is formed to stand against a cabal plotting a war to wipe out millions.");
            kingsMan.setReleaseDate("2021-12-22");
            kingsMan.setPlatform("Standard");
            kingsMan.setGenre("Action");
            kingsMan.setRating("R");
            kingsMan.setStars(3.8);
            kingsMan.setDuration("2h 11min");
            kingsMan.setYear("2021");
            kingsMan.setStatus(Movie.Status.UPCOMING);
            
            List<Movie.Starring> kingsManCast = Arrays.asList(
                new Movie.Starring("Ralph Fiennes", "/images/ralph-fiennes.jpeg"),
                new Movie.Starring("Gemma Arterton", "/images/gemma-arterton.jpeg")
            );
            kingsMan.setStarring(kingsManCast);
            
            // Save all movies
            Movie savedAvatar = movieRepository.save(avatar);
            Movie savedFreaky = movieRepository.save(freaky);
            Movie savedKingsMan = movieRepository.save(kingsMan);
            
            System.out.println("Created 3 default movies in MongoDB");
            System.out.println("Avatar ID: " + savedAvatar.getId());
            System.out.println("Freaky ID: " + savedFreaky.getId());
            System.out.println("Kings Man ID: " + savedKingsMan.getId());
            
            // Store movie IDs for schedule creation
            this.avatarId = savedAvatar.getId();
            this.freakyId = savedFreaky.getId();
            this.kingsManId = savedKingsMan.getId();
        } else {
            System.out.println("Movies already exist in MongoDB, skipping movie creation");
        }
    }
    
    // Store movie IDs for schedule creation
    private String avatarId;
    private String freakyId;
    private String kingsManId;
    
    private void createDefaultSchedules() {
        if (scheduleRepository.count() == 0 && avatarId != null) {
            System.out.println("Creating default schedules in MongoDB...");
            
            // Create schedules for Avatar
            Schedule schedule1 = new Schedule();
            schedule1.setMovieId(avatarId);
            schedule1.setDate("2024-01-15");
            schedule1.setShowtime("10:00 AM");
            schedule1.setHall("Hall A");
            schedule1.setPrice(250.0);
            schedule1.setAvailableSeats(100);
            schedule1.setTotalSeats(100);
            
            Schedule schedule2 = new Schedule();
            schedule2.setMovieId(avatarId);
            schedule2.setDate("2024-01-15");
            schedule2.setShowtime("2:00 PM");
            schedule2.setHall("Hall A");
            schedule2.setPrice(300.0);
            schedule2.setAvailableSeats(100);
            schedule2.setTotalSeats(100);
            
            // Create schedules for Freaky
            Schedule schedule3 = new Schedule();
            schedule3.setMovieId(freakyId);
            schedule3.setDate("2024-01-16");
            schedule3.setShowtime("11:00 AM");
            schedule3.setHall("Hall C");
            schedule3.setPrice(200.0);
            schedule3.setAvailableSeats(80);
            schedule3.setTotalSeats(80);
            
            scheduleRepository.saveAll(Arrays.asList(schedule1, schedule2, schedule3));
            System.out.println("Created 3 default schedules in MongoDB");
        } else {
            System.out.println("Schedules already exist in MongoDB, skipping schedule creation");
        }
    }
    
    private void createDefaultDiscounts() {
        if (discountRepository.count() == 0) {
            System.out.println("Creating default discounts in MongoDB...");
            
            // Discount 1: Student discount - matching your specified data
            Discount student = new Discount();
            student.setId("68c6771164ba49073721fe79"); // Set specific ID
            student.setDiscountCode("movie10new");
            student.setDescription("₹50 off for students");
            student.setDiscountType(Discount.DiscountType.PERCENTAGE);
            student.setDiscountValue(10.0);
            student.setMinAmount(0.0);
            student.setUsedCount(0);
            student.setValidFrom(LocalDateTime.of(2024, 12, 31, 18, 30)); // 2024-12-31T18:30:00
            student.setValidUntil(LocalDateTime.of(2026, 12, 31, 18, 29)); // 2026-12-31T18:29:00
            student.setPassword("User4@");
            student.setIsActive(true);
            student.setCreatedAt(LocalDateTime.of(2025, 9, 14, 8, 4, 33)); // Set creation time
            
            discountRepository.save(student);
            System.out.println("Created 1 default discount in MongoDB");
            System.out.println("Discount ID: " + student.getId());
            System.out.println("Discount password: User4@");
            System.out.println("Discount code: movie10new (10% off for students)");
        } else {
            System.out.println("Discounts already exist in MongoDB, skipping discount creation");
        }
    }
}
