package com.cinema.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "movies")
public class Movie {
    
    @Id
    private String id;
    
    @NotBlank(message = "Movie title is required")
    @Indexed
    private String title;
    
    @NotBlank(message = "Movie image is required")
    private String image;
    
    private String banner;
    
    @NotBlank(message = "Director name is required")
    @Indexed
    private String director;
    
    @NotBlank(message = "Movie description is required")
    private String description;
    
    @NotBlank(message = "Release date is required")
    @Field("release_date")
    private String releaseDate;
    
    @NotBlank(message = "Platform is required")
    private String platform;
    
    @NotBlank(message = "Genre is required")
    @Indexed
    private String genre;
    
    @NotBlank(message = "Rating is required")
    private String rating;
    
    @NotNull(message = "Star rating is required")
    @Min(value = 0, message = "Star rating must be between 0 and 5")
    @Max(value = 5, message = "Star rating must be between 0 and 5")
    private Double stars;
    
    @NotBlank(message = "Duration is required")
    private String duration;
    
    @NotBlank(message = "Year is required")
    @Field("movie_year")
    @Indexed
    private String year;
    
    @NotNull(message = "Movie status is required")
    @Indexed
    private Status status;
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    private List<Starring> starring;
    
    private List<Trailer> trailers;
    
    // Note: In MongoDB, we'll handle relationships differently
    // These will be referenced by movieId in their respective collections
    @JsonIgnore
    private List<String> bookingIds; // References to booking documents
    
    @JsonIgnore
    private List<String> scheduleIds; // References to schedule documents
    
    public enum Status {
        NOW_PLAYING, UPCOMING
    }
    
    public static class Starring {
        @NotBlank
        private String name;
        
        @NotBlank
        private String photo;
        
        // Constructors
        public Starring() {}
        
        public Starring(String name, String photo) {
            this.name = name;
            this.photo = photo;
        }
        
        // Getters and Setters
        public String getName() {
            return name;
        }
        
        public void setName(String name) {
            this.name = name;
        }
        
        public String getPhoto() {
            return photo;
        }
        
        public void setPhoto(String photo) {
            this.photo = photo;
        }
    }
    
    public static class Trailer {
        @NotBlank
        @Field("trailer_id")
        private String id;
        
        @NotBlank
        @Field("trailer_title")
        private String title;
        
        @NotBlank
        private String thumbnail;
        
        // Constructors
        public Trailer() {}
        
        public Trailer(String id, String title, String thumbnail) {
            this.id = id;
            this.title = title;
            this.thumbnail = thumbnail;
        }
        
        // Getters and Setters
        public String getId() {
            return id;
        }
        
        public void setId(String id) {
            this.id = id;
        }
        
        public String getTitle() {
            return title;
        }
        
        public void setTitle(String title) {
            this.title = title;
        }
        
        public String getThumbnail() {
            return thumbnail;
        }
        
        public void setThumbnail(String thumbnail) {
            this.thumbnail = thumbnail;
        }
    }
    
    // Constructors
    public Movie() {
        this.createdAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public String getId() {
        return id;
    }
    
    public void setId(String id) {
        this.id = id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getImage() {
        return image;
    }
    
    public void setImage(String image) {
        this.image = image;
        // Set banner to image if banner is null
        if (this.banner == null) {
            this.banner = image;
        }
    }
    
    public String getBanner() {
        return banner;
    }
    
    public void setBanner(String banner) {
        this.banner = banner;
    }
    
    public String getDirector() {
        return director;
    }
    
    public void setDirector(String director) {
        this.director = director;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public String getReleaseDate() {
        return releaseDate;
    }
    
    public void setReleaseDate(String releaseDate) {
        this.releaseDate = releaseDate;
    }
    
    public String getPlatform() {
        return platform;
    }
    
    public void setPlatform(String platform) {
        this.platform = platform;
    }
    
    public String getGenre() {
        return genre;
    }
    
    public void setGenre(String genre) {
        this.genre = genre;
    }
    
    public String getRating() {
        return rating;
    }
    
    public void setRating(String rating) {
        this.rating = rating;
    }
    
    public Double getStars() {
        return stars;
    }
    
    public void setStars(Double stars) {
        this.stars = stars;
    }
    
    public String getDuration() {
        return duration;
    }
    
    public void setDuration(String duration) {
        this.duration = duration;
    }
    
    public String getYear() {
        return year;
    }
    
    public void setYear(String year) {
        this.year = year;
    }
    
    public Status getStatus() {
        return status;
    }
    
    public void setStatus(Status status) {
        this.status = status;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public List<Starring> getStarring() {
        return starring;
    }
    
    public void setStarring(List<Starring> starring) {
        this.starring = starring;
    }
    
    public List<Trailer> getTrailers() {
        return trailers;
    }
    
    public void setTrailers(List<Trailer> trailers) {
        this.trailers = trailers;
    }
    
    public List<String> getBookingIds() {
        return bookingIds;
    }
    
    public void setBookingIds(List<String> bookingIds) {
        this.bookingIds = bookingIds;
    }
    
    public List<String> getScheduleIds() {
        return scheduleIds;
    }
    
    public void setScheduleIds(List<String> scheduleIds) {
        this.scheduleIds = scheduleIds;
    }
}
