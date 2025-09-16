package com.cinema.config;

import com.cinema.entity.Admin;
import com.cinema.entity.Movie;
import com.cinema.repository.AdminRepository;
import com.cinema.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private MovieRepository movieRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        createDefaultAdmin();
        createDefaultMovies();
    }
    
    private void createDefaultAdmin() {
        // Create default admin as specified in requirements
        String adminUsername = "Admin1";
        String adminPassword = "123";
        String adminNic = "123456789V";
        
        // Check if admin already exists
        if (!adminRepository.existsByUsername(adminUsername)) {
            Admin admin = new Admin();
            admin.setUsername(adminUsername);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setNicNumber(adminNic);
            
            adminRepository.save(admin);
            
            System.out.println("Default admin created:");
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
            System.out.println("Creating default movies...");
            
            // Movie 1: Havoc
            Movie havoc = new Movie();
            havoc.setTitle("Havoc");
            havoc.setImage("/images/havoc deatails.jpeg");
            havoc.setBanner("/images/Havoc.jpeg");
            havoc.setDirector("Gareth Evans");
            havoc.setDescription("A bruising action thriller about a detective who infiltrates a drug ring and gets too close to the criminal underworld.");
            havoc.setReleaseDate("2024-01-12");
            havoc.setPlatform("Netflix");
            havoc.setGenre("Action • Drama");
            havoc.setRating("R");
            havoc.setStars(4.2);
            havoc.setDuration("2h 15min");
            havoc.setYear("2024");
            havoc.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> havocCast = Arrays.asList(
                new Movie.Starring("Tom Hardy", "/images/Tom Hardy.jpeg"),
                new Movie.Starring("Forest Whitaker", "/images/Forest Whitaker.jpeg"),
                new Movie.Starring("Timothy Olyphant", "/images/Timothy Olyphant.jpeg")
            );
            havoc.setStarring(havocCast);
            
            List<Movie.Trailer> havocTrailers = Arrays.asList(
                new Movie.Trailer("1", "Official Trailer", "/images/Havoc.jpeg")
            );
            havoc.setTrailers(havocTrailers);
            
            // Movie 2: Freaky Tales
            Movie freaky = new Movie();
            freaky.setTitle("Freaky Tales");
            freaky.setImage("/images/Freaky details.jpeg");
            freaky.setBanner("/images/Freaky.jpeg");
            freaky.setDirector("Ryan Fleck");
            freaky.setDescription("A darkly comic anthology of four interconnected stories set in 1987 Oakland, blending hip-hop culture with supernatural elements.");
            freaky.setReleaseDate("2024-01-19");
            freaky.setPlatform("Hulu");
            freaky.setGenre("Horror • Comedy");
            freaky.setRating("R");
            freaky.setStars(4.0);
            freaky.setDuration("1h 55min");
            freaky.setYear("2024");
            freaky.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> freakyCast = Arrays.asList(
                new Movie.Starring("Pedro Pascal", "/images/Pedro Pascal.jpeg"),
                new Movie.Starring("Normani", "/images/Normani.jpeg"),
                new Movie.Starring("Angus Could", "/images/Angus Could.jpeg")
            );
            freaky.setStarring(freakyCast);
            
            List<Movie.Trailer> freakyTrailers = Arrays.asList(
                new Movie.Trailer("1", "Official Trailer", "/images/Freaky.jpeg")
            );
            freaky.setTrailers(freakyTrailers);
            
            // Movie 3: Sinners
            Movie sinners = new Movie();
            sinners.setTitle("Sinners");
            sinners.setImage("/images/Sinners details.jpeg");
            sinners.setBanner("/images/Sinners.jpg");
            sinners.setDirector("Ryan Coogler");
            sinners.setDescription("Twin brothers return to their hometown and encounter supernatural forces that threaten to tear their family apart.");
            sinners.setReleaseDate("2024-03-07");
            sinners.setPlatform("Theaters");
            sinners.setGenre("Thriller • Crime");
            sinners.setRating("PG-13");
            sinners.setStars(4.3);
            sinners.setDuration("2h 05min");
            sinners.setYear("2024");
            sinners.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> sinnersCast = Arrays.asList(
                new Movie.Starring("Michael B. Jordan", "/images/Michael B. Jordan.jpeg"),
                new Movie.Starring("Hailee Steinfeld", "/images/Hailee Steinfeld.jpeg"),
                new Movie.Starring("Jack Champion", "/images/Jack Champion.jpeg")
            );
            sinners.setStarring(sinnersCast);
            
            List<Movie.Trailer> sinnersTrailers = Arrays.asList(
                new Movie.Trailer("1", "Official Trailer", "/images/Sinners.jpg")
            );
            sinners.setTrailers(sinnersTrailers);
            
            // Movie 4: Bridget Jones: Mad About the Boy
            Movie bridget = new Movie();
            bridget.setTitle("Bridget Jones: Mad About the Boy");
            bridget.setImage("/images/bridget jones mad about the boy details.jpeg");
            bridget.setBanner("/images/bridget jones mad about the boy.jpeg");
            bridget.setDirector("Michael Morris");
            bridget.setDescription("Bridget Jones navigates the dating world as a single mother, finding herself torn between younger men and old flames.");
            bridget.setReleaseDate("2024-02-14");
            bridget.setPlatform("Universal Pictures");
            bridget.setGenre("Romance • Comedy");
            bridget.setRating("PG-13");
            bridget.setStars(3.8);
            bridget.setDuration("1h 45min");
            bridget.setYear("2024");
            bridget.setStatus(Movie.Status.NOW_PLAYING);
            
            List<Movie.Starring> bridgetCast = Arrays.asList(
                new Movie.Starring("Renée Zellweger", "/images/Renée Zellweger.jpeg"),
                new Movie.Starring("Hugh Grant", "/images/Hugh Grant.jpeg"),
                new Movie.Starring("Colin Firth", "/images/Colin Firth.jpeg")
            );
            bridget.setStarring(bridgetCast);
            
            List<Movie.Trailer> bridgetTrailers = Arrays.asList(
                new Movie.Trailer("1", "Official Trailer", "/images/bridget jones mad about the boy.jpeg")
            );
            bridget.setTrailers(bridgetTrailers);
            
            // Save all movies
            movieRepository.save(havoc);
            movieRepository.save(freaky);
            movieRepository.save(sinners);
            movieRepository.save(bridget);
            
            System.out.println("Created 4 default movies: Havoc, Freaky Tales, Sinners, Bridget Jones");
        } else {
            System.out.println("Movies already exist in database, skipping movie creation");
        }
    }
}
